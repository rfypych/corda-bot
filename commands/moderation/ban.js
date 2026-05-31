// ============================================================
// 0xrphy Bot v2 — Ban Command
// ============================================================

const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { checkUserPerms, checkBotPerms } = require("../../utils/permissions");
const { successEmbed, errorEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ban")
    .setDescription("Ban a member from the server")
    .addUserOption((opt) =>
      opt.setName("user").setDescription("The member to ban").setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName("reason").setDescription("Reason for ban").setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      if (!checkUserPerms(interaction, PermissionFlagsBits.BanMembers)) return;
      if (!checkBotPerms(interaction, PermissionFlagsBits.BanMembers)) return;

      const user = interaction.options.getUser("user");
      const reason = interaction.options.getString("reason") || "No reason provided";
      const member = await interaction.guild.members.fetch(user.id).catch(() => null);

      if (user.id === interaction.user.id) {
        return interaction.reply({
          embeds: [errorEmbed("Invalid Target", "You cannot ban yourself.")],
          ephemeral: true,
        });
      }

      if (user.id === client.user.id) {
        return interaction.reply({
          embeds: [errorEmbed("Nice Try", "I cannot ban myself.")],
          ephemeral: true,
        });
      }

      await interaction.guild.bans.create(user.id, { reason, deleteMessageDays: 1 });

      return interaction.reply({
        embeds: [
          successEmbed(
            "Member Banned",
            `**${user.tag}** has been banned.\n**Reason:** ${reason}`
          ),
        ],
      });
    } catch (err) {
      console.error("[ban]", err);
      return interaction.reply({
        embeds: [errorEmbed("Error", "Failed to ban the member.")],
        ephemeral: true,
      });
    }
  },
};
