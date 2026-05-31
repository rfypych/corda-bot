const fs = require("fs");
const path = require("path");
const { Client, GatewayIntentBits, Collection, Partials } = require("discord.js");
require("dotenv").config();

// ---- Config ----
const config = require("./config");

// ---- Initialize Client ----
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel, Partials.Message, Partials.Reaction],
});

// ---- Collections ----
client.commands = new Collection();
client.commandArray = [];
client.config = config;

// ---- Storage: load JSON data into client cache ----
const storage = require("./utils/storage");
client.storage = storage;

// Load all data files into memory cache
client.data = {
  instructions: storage.loadJSON("instructions"),
  warnings: storage.loadJSON("warnings"),
  settings: storage.loadJSON("settings"),
};

const instructionCount = Object.keys(client.data.instructions).length;
console.log(`[DATA] Loaded ${instructionCount} system instruction(s) from storage.`);

// ---- Handlers ----
require("./handlers/eventHandler")(client);
require("./handlers/commandHandler")(client);

// ---- Login ----
client.login(process.env.TOKEN).catch((err) => {
  console.error("[FATAL] Failed to login:", err.message);
  process.exit(1);
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n[SHUTDOWN] Saving data and exiting...");
  storage.saveJSON("instructions", client.data.instructions);
  storage.saveJSON("warnings", client.data.warnings);
  storage.saveJSON("settings", client.data.settings);
  process.exit(0);
});

module.exports = client;
