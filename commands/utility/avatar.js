// ============================================================
// 0xrphy Bot v2 — Avatar Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("avatar")
    .setDescription("View a user's avatar in full size")
    .addUserOption((opt) =>
      opt.setName("user").setDescription("The user (default: yourself)")
    ),

  category: "Utility",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const user = interaction.options.getUser("user") || interaction.user;

      const embed = new EmbedBuilder()
        .setTitle(`${user.username}'s Avatar`)
        .setURL(user.displayAvatarURL({ size: 4096 }))
        .setImage(user.displayAvatarURL({ size: 4096, dynamic: true }))
        .addFields({
          name: "Links",
          value:
            `[PNG](${user.displayAvatarURL({ size: 4096, format: "png" })}) | ` +
            `[JPG](${user.displayAvatarURL({ size: 4096, format: "jpg" })}) | ` +
            `[WEBP](${user.displayAvatarURL({ size: 4096, format: "webp" })})`,
          inline: true,
        })
        .setColor(config.colors.primary)
        .setFooter({ text: config.name })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("[avatar]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Failed to fetch avatar.")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
