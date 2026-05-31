// ============================================================
// 0xrphy Bot v2 — Configuration
// ============================================================

module.exports = {
  // ---- Bot Info ----
  name: "0xrphy Bot",
  version: "2.0.0",
  author: "0xrphy",
  description: "Advanced Discord moderation & utility bot with system instructions",

  // ---- Embed Colors ----
  colors: {
    primary: 0x5865f2,    // Blurple
    success: 0x57f287,    // Green
    error: 0xed4245,       // Red
    warning: 0xfee75c,     // Yellow
    info: 0x3ba55c,        // Discord green-ish
    muted: 0x2f3136,       // Dark grey
  },

  // ---- Emojis ----
  emojis: {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
    online: "🟢",
    offline: "🔴",
    boost: "💎",
    shield: "🛡️",
    lock: "🔒",
    unlock: "🔓",
    hammer: "🔨",
    mute: "🔇",
    warn: "⚠️",
    trash: "🗑️",
    bot: "🤖",
  },

  // ---- Command Categories ----
  categories: [
    { name: "Moderation", emoji: "🛡️", description: "Server moderation commands" },
    { name: "Utility", emoji: "🔧", description: "Useful utility commands" },
    { name: "Fun", emoji: "🎮", description: "Fun & games" },
    { name: "System", emoji: "⚙️", description: "Bot owner system commands" },
  ],
};
