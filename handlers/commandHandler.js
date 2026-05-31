// ============================================================
// 0xrphy Bot v2 — Command Handler (Recursive)
// ============================================================

const fs = require("fs");
const path = require("path");

/**
 * Recursively load all command files into client.commands Collection
 * @param {import("discord.js").Client} client
 */
module.exports = (client) => {
  const commandsDir = path.join(__dirname, "..", "commands");

  function loadCommands(dir) {
    const items = fs.readdirSync(dir, { withFileTypes: true });

    for (const item of items) {
      const fullPath = path.join(dir, item.name);
      if (item.isDirectory()) {
        loadCommands(fullPath);
      } else if (item.name.endsWith(".js")) {
        const command = require(fullPath);
        if (command.data && command.data.name) {
          client.commands.set(command.data.name, command);
          client.commandArray.push(command.data.toJSON());
        }
      }
    }
  }

  loadCommands(commandsDir);
  console.log(`[COMMANDS] Loaded ${client.commands.size} command(s)`);
};
