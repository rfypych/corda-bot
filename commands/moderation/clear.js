// ============================================================
// 0xrphy Bot v2 — Clear (Purge) Command
// ============================================================

const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { checkUserPerms, checkBotPerms } = require("../../utils/permissions");
const { successEmbed, errorEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("clear")
    .setDescription("Bulk delete messages in the channel")
    .addIntegerOption((opt) =>
      opt
        .setName("amount")
        .setDescription("Number of messages to delete (1-100)")
        .setRequired(false)
        .setMinValue(1)
        .setMaxValue(100)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      if (!checkUserPerms(interaction, PermissionFlagsBits.ManageMessages)) return;
      if (!checkBotPerms(interaction, PermissionFlagsBits.ManageMessages)) return;

      const amount = interaction.options.getInteger("amount") || 50;

      // Defer reply since bulk delete can take a moment
      await interaction.deferReply({ ephemeral: true });

      // Fetch and delete messages (fetch amount +1 to include the interaction response)
      const fetched = await interaction.channel.messages.fetch({
        limit: Math.min(amount, 100),
      });

      // Filter out messages older than 14 days (Discord API limit)
      const twoWeeksAgo = Date.now() - 14 * 24 * 60 * 60 * 1000;
      const deletable = fetched.filter((m) => m.createdTimestamp > twoWeeksAgo);

      if (deletable.size === 0) {
        return interaction.editReply({
          embeds: [errorEmbed("Nothing to Delete", "No messages younger than 14 days found.")],
        });
      }

      await interaction.channel.bulkDelete(deletable, true);

      return interaction.editReply({
        embeds: [
          successEmbed(
            "Messages Cleared",
            `Successfully deleted **${deletable.size}** message(s) in this channel.`
          ),
        ],
      });
    } catch (err) {
      console.error("[clear]", err);
      return interaction.editReply({
        embeds: [errorEmbed("Error", "Failed to clear messages.")],
      });
    }
  },
};
