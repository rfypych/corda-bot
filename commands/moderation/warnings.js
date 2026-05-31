// ============================================================
// 0xrphy Bot v2 — Warnings Command (View User Warnings)
// ============================================================

const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { checkUserPerms } = require("../../utils/permissions");
const { successEmbed, errorEmbed, infoEmbed } = require("../../utils/embed");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("warnings")
    .setDescription("View warnings for a member")
    .addUserOption((opt) =>
      opt.setName("user").setDescription("The member to check").setRequired(true)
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
      const guildId = interaction.guild.id;

      const warnings = client.data.warnings;
      const userWarnings = warnings[guildId]?.[user.id] || [];

      if (userWarnings.length === 0) {
        return interaction.reply({
          embeds: [infoEmbed("No Warnings", `**${user.tag}** has no warnings.`)],
        });
      }

      // Build description with up to 10 recent warnings
      const desc = userWarnings
        .slice(-10)
        .map((w, i) => {
          const date = new Date(w.date).toLocaleDateString();
          return `**#${i + 1}** — ${w.reason}\n   By: <@${w.moderator}> • ${date}`;
        })
        .join("\n\n");

      return interaction.reply({
        embeds: [
          new (require("discord.js").EmbedBuilder)()
            .setTitle(`⚠️ Warnings for ${user.tag}`)
            .setDescription(desc)
            .addFields({
              name: "Total Warnings",
              value: `${userWarnings.length}`,
              inline: true,
            })
            .setColor(0xfee75c)
            .setFooter({ text: "0xrphy Bot" })
            .setTimestamp(),
        ],
      });
    } catch (err) {
      console.error("[warnings]", err);
      return interaction.reply({
        embeds: [errorEmbed("Error", "Failed to fetch warnings.")],
        ephemeral: true,
      });
    }
  },
};
