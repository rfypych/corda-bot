# 0xrphy Bot v2

> Advanced Discord moderation & utility bot with **System Instructions** feature. Built with Discord.js v14, JSON storage (NO MongoDB), and PM2 process management.

## ✨ Features

- **System Instructions** — Set per-guild AI behavior instructions (owner only)
- **Full Moderation** — Kick, ban, mute, unban, warn, warnings, clear, lockdown
- **Utility Commands** — Help, ping, userinfo, serverinfo, avatar, poll, embed builder
- **Fun Commands** — 8ball, coinflip, roll
- **System Commands** — Bot info, restart, eval (all owner-only)
- **JSON Storage** — No MongoDB/mongoose, pure file-based JSON storage
- **PM2 Ready** — Auto-restart, graceful shutdown, ecosystem config
- **Prefix Commands** — Legacy `!` prefix support alongside slash commands

## 📦 Requirements

- **Node.js 18+** (20 recommended)
- A Discord Bot Token & Application ID
- Your Discord User ID (for owner-only commands)

## 🚀 Setup

### 1. Clone / Download

```bash
cd /path/to/project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

```bash
cp .env.example .env
nano .env
```

Fill in your real values:

```env
TOKEN=your_discord_bot_token_here
CLIENT_ID=your_bot_application_id
GUILD_ID=your_server_id
OWNER_ID=your_discord_user_id
BOT_PREFIX=!
```

### 4. Deploy Slash Commands

```bash
node deploy-commands.js
```

### 5. Start the Bot

```bash
node index.js
```

Or with PM2:

```bash
pm2 start ecosystem.config.js
pm2 save
```

### One-Click Setup (Ubuntu)

```bash
bash setup.sh
```

## 📋 Commands

### 🛡️ Moderation (Requires Permissions)

| Command | Description | Permissions |
|---------|-------------|-------------|
| `/kick` | Kick a member | KickMembers |
| `/ban` | Ban a member | BanMembers |
| `/mute` | Timeout a member | ModerateMembers |
| `/unban` | Unban a user | BanMembers |
| `/warn` | Warn a member (JSON storage) | ModerateMembers |
| `/warnings` | View a member's warnings | ModerateMembers |
| `/clear` | Bulk delete messages (1-100) | ManageMessages |
| `/lockdown` | Lock/unlock a channel | ManageChannels |

### 🔧 Utility

| Command | Description |
|---------|-------------|
| `/help` | View all commands by category |
| `/ping` | Check bot latency & uptime |
| `/userinfo` | View user info, badges, roles |
| `/serverinfo` | View server stats & info |
| `/avatar` | Get full-size user avatar |
| `/poll` | Create reaction polls (2-10 options) |
| `/embedbuilder` | Build custom embed messages |

### 🎮 Fun

| Command | Description |
|---------|-------------|
| `/8ball` | Ask the magic 8-ball |
| `/coinflip` | Flip a coin |
| `/roll` | Roll a dice (configurable max) |

### ⚙️ System (Owner Only)

| Command | Description |
|---------|-------------|
| `/instruction set <text>` | Set system instruction for guild |
| `/instruction view` | View current system instruction |
| `/instruction clear` | Clear system instruction |
| `/botinfo` | View bot stats & version |
| `/restart` | Restart the bot (PM2) |
| `/eval <code>` | Execute JavaScript code |

## 📝 System Instructions Guide

The **System Instructions** feature is the core feature of this bot. It allows the bot owner to define custom behavior rules per guild.

### How It Works

1. **Set an instruction** (owner only):
   ```
   /instruction set You are a helpful assistant that speaks Indonesian. Always be friendly.
   ```

2. **View the instruction** (anyone):
   ```
   /instruction view
   ```

3. **Clear the instruction** (owner only):
   ```
   /instruction clear
   ```

### Storage

Instructions are stored in `data/instructions.json`:
```json
{
  "guild_123456789": "You are a helpful assistant that speaks Indonesian.",
  "guild_987654321": "You are a security researcher assistant. Be professional."
}
```

- Instructions are loaded on bot startup and displayed in console
- Instructions are cached in memory for fast access
- When bot is mentioned (`@bot`) and an instruction exists, it's referenced in the reply
- Files are saved on every set/clear operation

## 🗂️ Project Structure

```
0xrphy-bot/
├── index.js              # Main entry point
├── deploy-commands.js    # Slash command registration
├── config.js             # Bot configuration
├── package.json
├── .env.example
├── .gitignore
├── setup.sh              # Ubuntu setup script
├── ecosystem.config.js   # PM2 configuration
├── handlers/
│   ├── eventHandler.js
│   └── commandHandler.js
├── events/
│   ├── ready.js
│   ├── interactionCreate.js
│   └── messageCreate.js
├── commands/
│   ├── moderation/        # kick, ban, mute, unban, warn, warnings, clear, lockdown
│   ├── utility/          # help, ping, userinfo, serverinfo, avatar, poll, embedbuilder
│   ├── fun/              # 8ball, coinflip, roll
│   └── system/           # instruction, botinfo, restart, eval
├── utils/
│   ├── embed.js          # Embed builders
│   ├── permissions.js    # Permission checks
│   └── storage.js        # JSON file storage
├── data/
│   ├── instructions.json
│   ├── warnings.json
│   └── settings.json
└── README.md
```

## 🖥️ VPS Deployment

1. Clone repo to your VPS
2. Run `bash setup.sh`
3. Edit `.env` with your tokens
4. Run `node deploy-commands.js`
5. Bot starts automatically with PM2

### PM2 Commands

```bash
pm2 logs 0xrphy-bot    # View logs
pm2 restart 0xrphy-bot  # Manual restart
pm2 stop 0xrphy-bot     # Stop bot
pm2 monit               # Monitor
```

## 📄 License

MIT — Built by **0xrphy**
