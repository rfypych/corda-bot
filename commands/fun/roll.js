// ============================================================
// 0xrphy Bot v2 — Roll Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("roll")
    .setDescription("Roll a dice (default: 1-6)")
    .addIntegerOption((opt) =>
      opt
        .setName("max")
        .setDescription("Maximum number on the dice")
        .setRequired(false)
        .setMinValue(2)
        .setMaxValue(1000)
    ),

  category: "Fun",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const max = interaction.options.getInteger("max") || 6;
      const result = Math.floor(Math.random() * max) + 1;

      const embed = new EmbedBuilder()
        .setTitle("🎲 Dice Roll")
        .setDescription(`You rolled a **${result}** (1–${max})`)
        .setColor(config.colors.primary)
        .setFooter({ text: config.name })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("[roll]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Dice got lost!")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
