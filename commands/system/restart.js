// ============================================================
// 0xrphy Bot v2 — Restart Command (Owner Only, PM2)
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("restart")
    .setDescription("Restart the bot (OWNER ONLY, requires PM2)"),

  category: "System",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      // OWNER ONLY check
      if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setTitle("⛔ Access Denied")
              .setDescription("Only the bot **OWNER** can restart the bot.")
              .setColor(config.colors.error)
              .setFooter({ text: config.name })
              .setTimestamp(),
          ],
          ephemeral: true,
        });
      }

      await interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setTitle("🔄 Restarting...")
            .setDescription("The bot is shutting down for restart. PM2 will auto-restart it.")
            .setColor(config.colors.warning)
            .setFooter({ text: config.name })
            .setTimestamp(),
        ],
      });

      console.log(`[RESTART] Initiated by ${interaction.user.tag}`);

      // Give Discord a moment to send the reply
      setTimeout(() => {
        process.exit(1); // Exit with error code 1 so PM2 auto-restarts
      }, 1500);
    } catch (err) {
      console.error("[restart]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Failed to restart.")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
