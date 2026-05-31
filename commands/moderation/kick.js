// ============================================================
// 0xrphy Bot v2 — Kick Command
// ============================================================

const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { checkUserPerms, checkBotPerms } = require("../../utils/permissions");
const { successEmbed, errorEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kick a member from the server")
    .addUserOption((opt) =>
      opt.setName("user").setDescription("The member to kick").setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName("reason").setDescription("Reason for kick").setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      if (!checkUserPerms(interaction, PermissionFlagsBits.KickMembers)) return;
      if (!checkBotPerms(interaction, PermissionFlagsBits.KickMembers)) return;

      const user = interaction.options.getUser("user");
      const reason = interaction.options.getString("reason") || "No reason provided";
      const member = await interaction.guild.members.fetch(user.id).catch(() => null);

      if (!member) {
        return interaction.reply({
          embeds: [errorEmbed("Not Found", "That user is not in this server.")],
          ephemeral: true,
        });
      }

      if (member.id === interaction.user.id) {
        return interaction.reply({
          embeds: [errorEmbed("Invalid Target", "You cannot kick yourself.")],
          ephemeral: true,
        });
      }

      if (member.id === client.user.id) {
        return interaction.reply({
          embeds: [errorEmbed("Nice Try", "I cannot kick myself.")],
          ephemeral: true,
        });
      }

      await member.kick(reason);

      return interaction.reply({
        embeds: [
          successEmbed(
            "Member Kicked",
            `**${user.tag}** has been kicked.\n**Reason:** ${reason}`
          ),
        ],
      });
    } catch (err) {
      console.error("[kick]", err);
      return interaction.reply({
        embeds: [errorEmbed("Error", "Failed to kick the member.")],
        ephemeral: true,
      });
    }
  },
};
