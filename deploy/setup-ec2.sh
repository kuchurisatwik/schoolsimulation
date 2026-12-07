#!/usr/bin/env bash
# First-time setup for a fresh Ubuntu 24.04 t3.micro.
# Run once, as ubuntu:  bash ~/setup-ec2.sh
set -euo pipefail

APP_DIR=/var/www/labmate

echo "==> 2GB swap (t3.micro has only 1GB RAM; the Vite build needs headroom)"
if [ ! -f /swapfile ]; then
  sudo fallocate -l 2G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
fi

echo "==> Packages"
sudo apt-get update -y
sudo apt-get install -y curl ca-certificates nginx rsync

echo "==> Node.js 20 LTS"
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
node -v

echo "==> App directory"
sudo mkdir -p "$APP_DIR"
sudo chown -R ubuntu:ubuntu "$APP_DIR"

echo "==> Firewall"
sudo ufw allow OpenSSH || true
sudo ufw allow 'Nginx Full' || true
sudo ufw --force enable || true

echo "==> Done. Upload the code to $APP_DIR, then run deploy/release.sh"
