// ============================================================
// 0xrphy Bot v2 — Embed Utilities
// ============================================================

const { EmbedBuilder } = require("discord.js");
const config = require("../config");

/**
 * Create a success (green) embed
 */
function successEmbed(title, description = null) {
  return new EmbedBuilder()
    .setTitle(`${config.emojis.success} ${title}`)
    .setDescription(description)
    .setColor(config.colors.success)
    .setFooter({ text: config.name })
    .setTimestamp();
}

/**
 * Create an error (red) embed
 */
function errorEmbed(title, description = null) {
  return new EmbedBuilder()
    .setTitle(`${config.emojis.error} ${title}`)
    .setDescription(description)
    .setColor(config.colors.error)
    .setFooter({ text: config.name })
    .setTimestamp();
}

/**
 * Create an info (primary blurple) embed
 */
function infoEmbed(title, description = null) {
  return new EmbedBuilder()
    .setTitle(`${config.emojis.info} ${title}`)
    .setDescription(description)
    .setColor(config.colors.primary)
    .setFooter({ text: config.name })
    .setTimestamp();
}

module.exports = { successEmbed, errorEmbed, infoEmbed };
