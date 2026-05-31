// ============================================================
// 0xrphy Bot v2 — Coin Flip Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("coinflip")
    .setDescription("Flip a coin — heads or tails"),

  category: "Fun",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const result = Math.random() < 0.5 ? "Heads" : "Tails";
      const emoji = result === "Heads" ? "👑" : "🪙";

      const embed = new EmbedBuilder()
        .setTitle(`${emoji} Coin Flip`)
        .setDescription(`The coin landed on: **${result}**!`)
        .setColor(config.colors.primary)
        .setFooter({ text: config.name })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("[coinflip]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Coin got stuck!")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
