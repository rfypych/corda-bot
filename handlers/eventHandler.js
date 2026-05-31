// ============================================================
// 0xrphy Bot v2 — Event Handler
// ============================================================

const fs = require("fs");
const path = require("path");

/**
 * Dynamically load all event files from events/ directory
 * @param {import("discord.js").Client} client
 */
module.exports = (client) => {
  const eventsDir = path.join(__dirname, "..", "events");
  const eventFiles = fs.readdirSync(eventsDir).filter((f) => f.endsWith(".js"));

  for (const file of eventFiles) {
    const filePath = path.join(eventsDir, file);
    const event = require(filePath);

    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }

    console.log(`[EVENTS] Loaded: ${event.name}`);
  }
};
