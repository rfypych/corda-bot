#!/bin/bash
# ============================================================
# 0xrphy Bot v2 — Setup Script (Ubuntu/Debian)
# ============================================================

set -e

echo "============================================"
echo "  0xrphy Bot v2 — Setup & Install"
echo "============================================"

# ---- Update system ----
echo "[1/6] Updating system packages..."
sudo apt-get update -y

# ---- Install Node.js 20 ----
echo "[2/6] Installing Node.js 20.x..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
else
    echo "Node.js already installed: $(node -v)"
fi

# ---- Install dependencies ----
echo "[3/6] Installing npm dependencies..."
npm install

# ---- Create .env from example if missing ----
echo "[4/6] Configuring environment..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠  Created .env from .env.example — EDIT IT with your real tokens!"
else
    echo "✓ .env already exists"
fi

# ---- Deploy slash commands ----
echo "[5/6] Deploying slash commands..."
node deploy-commands.js

# ---- Install PM2 & start ----
echo "[6/6] Setting up PM2 process manager..."
if ! command -v pm2 &> /dev/null; then
    sudo npm install -g pm2
fi

pm2 start ecosystem.config.js
pm2 save
pm2 startup 2>/dev/null || true

echo ""
echo "============================================"
echo "  ✅ Setup complete! Bot is running."
echo "  Edit .env with your tokens if needed."
echo "  Use 'pm2 logs 0xrphy-bot' to view logs."
echo "============================================"
