// ============================================================
// 0xrphy Bot v2 — Warn Command (JSON Storage)
// ============================================================

const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { checkUserPerms, checkBotPerms } = require("../../utils/permissions");
const { successEmbed, errorEmbed } = require("../../utils/embed");
const storage = require("../../utils/storage");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("warn")
    .setDescription("Warn a member (stored in JSON)")
    .addUserOption((opt) =>
      opt.setName("user").setDescription("The member to warn").setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName("reason").setDescription("Reason for warning").setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      if (!checkUserPerms(interaction, PermissionFlagsBits.ModerateMembers)) return;

      const user = interaction.options.getUser("user");
      const reason = interaction.options.getString("reason");
      const guildId = interaction.guild.id;
      const member = await interaction.guild.members.fetch(user.id).catch(() => null);

      if (!member) {
        return interaction.reply({
          embeds: [errorEmbed("Not Found", "That user is not in this server.")],
          ephemeral: true,
        });
      }

      if (user.id === interaction.user.id) {
        return interaction.reply({
          embeds: [errorEmbed("Invalid Target", "You cannot warn yourself.")],
          ephemeral: true,
        });
      }

      // Load / save warnings (synced to client cache + JSON file)
      const warnings = client.data.warnings;
      if (!warnings[guildId]) warnings[guildId] = [];
      if (!warnings[guildId][user.id]) warnings[guildId][user.id] = [];

      warnings[guildId][user.id].push({
        reason,
        moderator: interaction.user.id,
        date: new Date().toISOString(),
      });

      client.data.warnings = warnings;
      storage.saveJSON("warnings", warnings);

      const count = warnings[guildId][user.id].length;

      return interaction.reply({
        embeds: [
          successEmbed(
            "Member Warned",
            `**${user.tag}** has been warned.\n` +
            `**Reason:** ${reason}\n` +
            `**Total Warnings:** ${count}`
          ),
        ],
      });
    } catch (err) {
      console.error("[warn]", err);
      return interaction.reply({
        embeds: [errorEmbed("Error", "Failed to warn the member.")],
        ephemeral: true,
      });
    }
  },
};
