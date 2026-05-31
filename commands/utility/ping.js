// ============================================================
// 0xrphy Bot v2 — Ping Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const ms = require("ms");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check bot latency and uptime"),

  category: "Utility",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      // Defer for accurate round-trip measurement
      const sent = await interaction.deferReply({ ephemeral: false });

      const wsPing = client.ws.ping;
      const apiPing = Date.now() - sent.createdTimestamp;
      const uptime = client.uptime;

      const embed = new EmbedBuilder()
        .setTitle("🏓 Pong!")
        .setDescription("Bot performance metrics")
        .addFields(
          { name: "WebSocket", value: `${wsPing}ms`, inline: true },
          { name: "API Latency", value: `${apiPing}ms`, inline: true },
          { name: "Uptime", value: ms(uptime, { long: true }), inline: true }
        )
        .setColor(config.colors.success)
        .setFooter({ text: config.name })
        .setTimestamp();

      return interaction.editReply({ embeds: [embed] });
    } catch (err) {
      console.error("[ping]", err);
      return interaction.editReply({
        content: "Failed to fetch ping.",
      });
    }
  },
};
