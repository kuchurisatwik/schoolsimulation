# Deploying LabMate to a t3.micro (demo)

One EC2 instance runs everything: **nginx** serves the built SPA from `dist/` and reverse-proxies
`/api/*` to the **Express API** on port 4000, which systemd keeps alive. Because the frontend calls
`/api` relatively ([apiClient.ts](../src/services/apiClient.ts)), same-origin proxying means there is
nothing to configure in the app itself — no CORS, no API base URL, no env vars.

```
browser ──80──> nginx ──┬── /            -> /var/www/labmate/dist  (static, SPA fallback)
                        └── /api/*       -> 127.0.0.1:4000         (labmate-api.service)
                                              └── backend/data/progress.json
```

---

## 1. Launch the instance

AWS Console → EC2 → **Launch instance**

| Setting | Value |
|---|---|
| Name | `labmate-demo` |
| AMI | **Ubuntu Server 24.04 LTS (x86_64)** |
| Instance type | **t3.micro** |
| Key pair | `labmate-demo` — saved at `C:\Users\ksris\Downloads\labmate-demo.pem` |
| Network → Security group | allow **SSH 22** (source: My IP), **HTTP 80** (source: Anywhere) |
| Storage | 16 GiB gp3 |

Launch, then copy the **Public IPv4 address**. For a demo the public IP is fine; if you want it to
survive a stop/start, allocate an **Elastic IP** and associate it.

> Windows note: `.pem` permissions. `ssh` refuses a key that other accounts can read:
> ```powershell
> icacls C:\Users\ksris\Downloads\labmate-demo.pem /inheritance:r /grant:r "$($env:USERNAME):(R)"
> ```
> (already applied to this key)

## 2. Prepare the server (once)

```powershell
scp -i C:\Users\ksris\Downloads\labmate-demo.pem ".\deploy\setup-ec2.sh" ubuntu@<PUBLIC_IP>:~/
ssh -i C:\Users\ksris\Downloads\labmate-demo.pem ubuntu@<PUBLIC_IP> "bash ~/setup-ec2.sh"
```

This installs Node 20, nginx, adds **2 GB of swap** (t3.micro has 1 GB RAM and the Vite build will
OOM without it), creates `/var/www/labmate`, and opens the firewall.

## 3. Ship the code

From the project root, on your machine:

```powershell
.\deploy\upload.ps1 -KeyPath C:\Users\ksris\Downloads\labmate-demo.pem -HostName 43.205.45.227 -Release
```

It tars the project (skipping `node_modules`/`dist`), copies it to `/var/www/labmate`, then runs
`deploy/release.sh`, which:

1. `npm ci && npm run build` → produces `dist/`
2. `npm --prefix backend ci` → installs the API deps (**including devDeps — `tsx` lives there and
   `npm start` runs the TypeScript directly**)
3. installs and starts `labmate-api.service`
4. installs the nginx site and reloads
5. curls `/api/health`

Open **http://43.205.45.227**.

## 4. Redeploying after a change

Same one-liner — it's idempotent:

```powershell
.\deploy\upload.ps1 -KeyPath C:\Users\ksris\Downloads\labmate-demo.pem -HostName 43.205.45.227 -Release
```

---

## Operating it

```bash
sudo systemctl status labmate-api        # is the API up?
journalctl -u labmate-api -f             # API logs
sudo systemctl restart labmate-api
sudo tail -f /var/log/nginx/error.log    # nginx errors
curl -s localhost:4000/api/health        # bypass nginx
free -h                                  # RAM + swap
```

## Live deployment

| | |
|---|---|
| Instance | `i-02eec0ae2659de936` — `labmate-demo`, t3.micro, **ap-south-1** |
| Elastic IP | **43.205.45.227** (`eipalloc-0f9506ed21045bd0a`) — permanent, survives stop/start |
| Security group | `sg-0d4a45af4910b52fe` — inbound 22, 80, 443 |
| Live URL | **https://edu.diigoo.com** (TLS, auto-renewing) |
| Direct IP | **http://43.205.45.227** (HTTP only, DNS-independent fallback) |
| AWS account | `198146918643` (`nagasai@diigoo.com`) |

### Two ways in

| URL | Notes |
|---|---|
| **https://edu.diigoo.com** | Canonical. HTTP on this name 301s to HTTPS. |
| **http://43.205.45.227** | Served by [nginx-labmate-ip.conf](nginx-labmate-ip.conf), a separate site file matched by exact `server_name`. Works even while DNS is propagating. HTTP only - Let's Encrypt does not issue certs for IPs, so `https://<ip>` will always warn. |

**Do not hand-edit the domain's nginx site on the server.** Certbot owns it, and its
port-80 block ends in `return 404` for any host that is not the domain - that is why
the bare IP needs its own file. `release.sh` refuses to overwrite a certbot-managed
site, so a redeploy can no longer silently drop TLS.

## Domain + HTTPS

`diigoo.com` DNS is on **GoDaddy** (`ns67/ns68.domaincontrol.com`). Whoever holds that login adds:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | `edu` | `43.205.45.227` | 600 |

Nothing else changes — the apex and `www` (both on `3.7.251.176`) are untouched.

Once it resolves, from the project root:

```powershell
ssh -i C:\Users\ksris\Downloads\labmate-demo.pem ubuntu@43.205.45.227 "cd /var/www/labmate && bash deploy/enable-https.sh edu.diigoo.com"
```

[enable-https.sh](enable-https.sh) refuses to run unless the record already points at this instance
— certbot proves ownership over the live domain, and a premature attempt burns Let's Encrypt rate
limit (5 failures per account per hour). It then installs certbot, issues the cert, adds the
HTTP→HTTPS redirect, and dry-run-tests auto-renewal.

Check propagation first:

```powershell
Resolve-DnsName edu.diigoo.com -Type A -Server 8.8.8.8
```

## Things to know for a demo box

- **Progress data is a JSON file** (`backend/data/progress.json`) and is *not* in the upload
  archive, so redeploys keep it. It dies with the instance — fine for a demo, swap `JsonStore` for
  SQLite/RDS if it ever needs to be real.
- **The build runs on the server.** If it's ever too slow, build locally (`npm run build`) and
  `scp -r dist` up instead — the box only needs the static output plus `backend/`.
- **Cost:** t3.micro is ~$7.50/month on-demand in most regions, plus ~$1.30 for 16 GB storage.
  t3.micro is free-tier eligible for 750 h/month if the account is still in its first 12 months.
- **The Elastic IP inverts the stop-to-save advice.** It is free *only while attached to a running
  instance*; a stopped instance is billed ~$0.005/h (~$3.60/month) for holding the IP. Leave the box
  running for the demo period, and when you're done **release the Elastic IP**, not just the
  instance: `aws ec2 release-address --region ap-south-1 --allocation-id eipalloc-0f9506ed21045bd0a`
  **Stop the instance when you're not demoing** — and note that a non-Elastic public IP changes on
  every stop/start.
- **Security group:** port 4000 is deliberately *not* open. The API is only reachable through nginx.
