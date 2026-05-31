// ============================================================
// 0xrphy Bot v2 — Unban Command
// ============================================================

const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { checkUserPerms, checkBotPerms } = require("../../utils/permissions");
const { successEmbed, errorEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("unban")
    .setDescription("Unban a previously banned user")
    .addStringOption((opt) =>
      opt
        .setName("userid")
        .setDescription("The ID of the user to unban")
        .setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName("reason").setDescription("Reason for unban").setRequired(false)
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

      const userId = interaction.options.getString("userid");
      const reason = interaction.options.getString("reason") || "No reason provided";

      // Check if user is actually banned
      const banList = await interaction.guild.bans.fetch().catch(() => null);
      if (!banList || !banList.has(userId)) {
        return interaction.reply({
          embeds: [errorEmbed("Not Banned", "That user is not currently banned.")],
          ephemeral: true,
        });
      }

      const bannedUser = banList.get(userId).user;
      await interaction.guild.bans.remove(userId, reason);

      return interaction.reply({
        embeds: [
          successEmbed(
            "User Unbanned",
            `**${bannedUser.tag}** has been unbanned.\n**Reason:** ${reason}`
          ),
        ],
      });
    } catch (err) {
      console.error("[unban]", err);
      return interaction.reply({
        embeds: [errorEmbed("Error", "Failed to unban the user. Check the ID and try again.")],
        ephemeral: true,
      });
    }
  },
};
