// ============================================================
// 0xrphy Bot v2 — Mute (Timeout) Command
// ============================================================

const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const ms = require("ms");
const { checkUserPerms, checkBotPerms } = require("../../utils/permissions");
const { successEmbed, errorEmbed, infoEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("mute")
    .setDescription("Timeout a member in the server")
    .addUserOption((opt) =>
      opt.setName("user").setDescription("The member to mute").setRequired(true)
    )
    .addStringOption((opt) =>
      opt
        .setName("duration")
        .setDescription("Duration (e.g. 1m, 1h, 1d)")
        .setRequired(false)
        .addChoices(
          { name: "60 Seconds", value: "60s" },
          { name: "5 Minutes", value: "5m" },
          { name: "10 Minutes", value: "10m" },
          { name: "30 Minutes", value: "30m" },
          { name: "1 Hour", value: "1h" },
          { name: "6 Hours", value: "6h" },
          { name: "1 Day", value: "1d" },
          { name: "1 Week", value: "7d" }
        )
    )
    .addStringOption((opt) =>
      opt.setName("reason").setDescription("Reason for mute").setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      if (!checkUserPerms(interaction, PermissionFlagsBits.ModerateMembers)) return;
      if (!checkBotPerms(interaction, PermissionFlagsBits.ModerateMembers)) return;

      const user = interaction.options.getUser("user");
      const durationStr = interaction.options.getString("duration") || "1h";
      const reason = interaction.options.getString("reason") || "No reason provided";

      const member = await interaction.guild.members.fetch(user.id).catch(() => null);
      if (!member) {
        return interaction.reply({
          embeds: [errorEmbed("Not Found", "That user is not in this server.")],
          ephemeral: true,
        });
      }

      if (user.id === interaction.user.id) {
        return interaction.reply({
          embeds: [errorEmbed("Invalid Target", "You cannot mute yourself.")],
          ephemeral: true,
        });
      }

      // Parse duration (max 28 days = 2419200000 ms)
      let duration = ms(durationStr);
      if (!duration || duration > 2419200000) {
        return interaction.reply({
          embeds: [errorEmbed("Invalid Duration", "Please provide a valid duration (max 28 days).")],
          ephemeral: true,
        });
      }

      await member.timeout(duration, reason);

      const formatted = ms(duration, { long: true });

      return interaction.reply({
        embeds: [
          successEmbed(
            "Member Muted",
            `**${user.tag}** has been timed out.\n` +
            `**Duration:** ${formatted}\n**Reason:** ${reason}`
          ),
        ],
      });
    } catch (err) {
      console.error("[mute]", err);
      return interaction.reply({
        embeds: [errorEmbed("Error", "Failed to mute the member.")],
        ephemeral: true,
      });
    }
  },
};
