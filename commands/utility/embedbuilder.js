// ============================================================
// 0xrphy Bot v2 — Embed Builder Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("embedbuilder")
    .setDescription("Create a custom embed message")
    .addStringOption((opt) =>
      opt.setName("title").setDescription("Embed title").setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName("description").setDescription("Embed description").setRequired(true)
    )
    .addStringOption((opt) =>
      opt
        .setName("color")
        .setDescription("Hex color code (e.g. #5865F2)")
        .setRequired(false)
    )
    .addStringOption((opt) =>
      opt.setName("image").setDescription("Image URL").setRequired(false)
    ),

  category: "Utility",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const title = interaction.options.getString("title");
      const description = interaction.options.getString("description");
      const colorInput = interaction.options.getString("color");
      const image = interaction.options.getString("image");

      // Parse color
      let color = config.colors.primary;
      if (colorInput) {
        const cleaned = colorInput.replace("#", "");
        const parsed = parseInt(cleaned, 16);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 0xffffff) {
          color = parsed;
        }
      }

      const embed = new EmbedBuilder()
        .setTitle(title)
        .setDescription(description)
        .setColor(color)
        .setFooter({ text: config.name })
        .setTimestamp();

      if (image) {
        embed.setImage(image);
      }

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("[embedbuilder]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Failed to build embed.")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
