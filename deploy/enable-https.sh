#!/usr/bin/env bash
# Issue a Let's Encrypt cert for the demo subdomain and turn on HTTPS.
#
# Run ONLY after the DNS A record resolves to this box — certbot proves ownership
# by fetching http://$DOMAIN/.well-known/..., so a missing or stale record fails.
#
#   bash deploy/enable-https.sh edu.diigoo.com
set -euo pipefail

DOMAIN="${1:-edu.diigoo.com}"
EMAIL="${2:-diigoo.sai@gmail.com}"

echo "==> Checking that $DOMAIN points here"
RESOLVED=$(getent hosts "$DOMAIN" | awk '{print $1}' | head -1 || true)
MINE=$(curl -fsS --max-time 10 http://169.254.169.254/latest/meta-data/public-ipv4 \
       -H "X-aws-ec2-metadata-token: $(curl -fsS -X PUT http://169.254.169.254/latest/api/token \
          -H 'X-aws-ec2-metadata-token-ttl-seconds: 60')" || true)

if [ -z "$RESOLVED" ]; then
  echo "FAIL: $DOMAIN does not resolve yet. Wait for DNS propagation." >&2
  exit 1
fi
echo "    $DOMAIN -> $RESOLVED   (this instance: ${MINE:-unknown})"
if [ -n "$MINE" ] && [ "$RESOLVED" != "$MINE" ]; then
  echo "FAIL: DNS points at $RESOLVED, not this instance ($MINE)." >&2
  echo "      Either the record is wrong or propagation is incomplete." >&2
  exit 1
fi

echo "==> Installing certbot"
sudo apt-get update -y
sudo apt-get install -y certbot python3-certbot-nginx

echo "==> Requesting certificate"
# --redirect makes certbot add the HTTP->HTTPS redirect to the nginx site.
sudo certbot --nginx \
  -d "$DOMAIN" \
  --non-interactive --agree-tos --email "$EMAIL" \
  --redirect

echo "==> Verifying renewal timer"
sudo systemctl list-timers 'certbot*' --no-pager || true
sudo certbot renew --dry-run

echo "==> Done: https://$DOMAIN"
