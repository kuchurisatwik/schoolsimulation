#!/usr/bin/env bash
# Build + (re)start the app. Run on the server, from /var/www/labmate:
#   bash deploy/release.sh
set -euo pipefail

APP_DIR=/var/www/labmate
cd "$APP_DIR"

echo "==> Frontend deps + build"
npm ci --no-audit --fund=false || npm install --no-audit --fund=false
npm run build

echo "==> Backend deps (tsx is a devDependency, so install all of them)"
npm --prefix backend ci --no-audit --fund=false || npm --prefix backend install --no-audit --fund=false
mkdir -p backend/data

echo "==> systemd unit for the API"
sudo cp deploy/labmate-api.service /etc/systemd/system/labmate-api.service
sudo systemctl daemon-reload
sudo systemctl enable labmate-api
sudo systemctl restart labmate-api

echo "==> nginx"
# Once certbot has issued a cert it rewrites this site file, adding the 443
# block and an HTTP->HTTPS redirect. Copying our HTTP-only template over that
# silently removes TLS until certbot is re-run, so leave a managed file alone.
if sudo grep -q "managed by Certbot" /etc/nginx/sites-available/labmate 2>/dev/null; then
  echo "    site is certbot-managed (TLS live) - keeping it"
  echo "    to change nginx: edit deploy/nginx-labmate.conf, install it manually,"
  echo "    then re-run deploy/enable-https.sh to restore TLS"
else
  sudo cp deploy/nginx-labmate.conf /etc/nginx/sites-available/labmate
  sudo ln -sf /etc/nginx/sites-available/labmate /etc/nginx/sites-enabled/labmate
fi
# IP access lives in its own file, which certbot never rewrites, so it is
# always safe to refresh.
sudo cp deploy/nginx-labmate-ip.conf /etc/nginx/sites-available/labmate-ip
sudo ln -sf /etc/nginx/sites-available/labmate-ip /etc/nginx/sites-enabled/labmate-ip
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx

echo "==> Health check"
sleep 2
curl -fsS http://127.0.0.1:4000/api/health && echo
echo "Release complete."
