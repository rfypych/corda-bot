// ============================================================
// 0xrphy Bot v2 — Lockdown Command
// ============================================================

const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require("discord.js");
const { checkUserPerms, checkBotPerms } = require("../../utils/permissions");
const { successEmbed, errorEmbed, infoEmbed } = require("../../utils/embed");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("lockdown")
    .setDescription("Toggle channel lockdown (lock/unlock)")
    .addStringOption((opt) =>
      opt
        .setName("mode")
        .setDescription("Lock or unlock the channel")
        .setRequired(false)
        .addChoices(
          { name: "🔒 Lock", value: "on" },
          { name: "🔓 Unlock", value: "off" }
        )
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      if (!checkUserPerms(interaction, PermissionFlagsBits.ManageChannels)) return;
      if (!checkBotPerms(interaction, PermissionFlagsBits.ManageChannels)) return;

      const mode = interaction.options.getString("mode");
      const channel = interaction.channel;

      if (channel.type !== ChannelType.GuildText) {
        return interaction.reply({
          embeds: [errorEmbed("Invalid Channel", "This command only works in text channels.")],
          ephemeral: true,
        });
      }

      // If no mode specified, toggle
      const currentPerms = channel.permissionOverwrites.cache.get(interaction.guild.id);
      const currentlyLocked =
        currentPerms && currentPerms.deny.has(PermissionFlagsBits.SendMessages);
      const doLock = mode === "on" ? true : mode === "off" ? false : !currentlyLocked;

      await channel.permissionOverwrites.edit(interaction.guild.id, {
        SendMessages: doLock ? false : null, // null resets to default
        AddReactions: doLock ? false : null,
      });

      if (doLock) {
        return interaction.reply({
          embeds: [
            successEmbed(
              `${config.emojis.lock} Channel Locked`,
              `This channel is now in lockdown.\n**Use:** \`/lockdown off\` to unlock.`
            ),
          ],
        });
      } else {
        return interaction.reply({
          embeds: [
            successEmbed(
              `${config.emojis.unlock} Channel Unlocked`,
              "This channel is now open for messages."
            ),
          ],
        });
      }
    } catch (err) {
      console.error("[lockdown]", err);
      return interaction.reply({
        embeds: [errorEmbed("Error", "Failed to toggle lockdown.")],
        ephemeral: true,
      });
    }
  },
};
