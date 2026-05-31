const { REST, Routes, ApplicationCommandOptionType } = require("discord.js");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

// ---- Config ----
const { TOKEN, CLIENT_ID, GUILD_ID } = process.env;

// ---- Load all commands recursively ----
const commands = [];
function loadCommands(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    if (file.isDirectory()) {
      loadCommands(path.join(dir, file.name));
    } else if (file.name.endsWith(".js")) {
      const cmd = require(path.join(dir, file.name));
      if (cmd.data && cmd.data.name) {
        commands.push(cmd.data.toJSON());
        console.log(`[DEPLOY] Registered: ${cmd.data.name}`);
      }
    }
  }
}

loadCommands(path.join(__dirname, "commands"));

// ---- REST API deploy ----
const rest = new REST({ version: "10" }).setToken(TOKEN);

(async () => {
  try {
    console.log(`[DEPLOY] Refreshing ${commands.length} application (/) commands...`);

    // Guild-scoped deploy (instant, no global propagation delay)
    await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), {
      body: commands,
    });

    console.log(`[DEPLOY] ✅ Successfully reloaded ${commands.length} guild commands.`);
  } catch (error) {
    console.error("[DEPLOY] ❌ Error deploying commands:", error);
  }
})();
