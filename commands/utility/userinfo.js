// ============================================================
// 0xrphy Bot v2 — User Info Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, time } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("userinfo")
    .setDescription("View information about a user")
    .addUserOption((opt) =>
      opt.setName("user").setDescription("The user to check (default: yourself)")
    ),

  category: "Utility",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const user = interaction.options.getUser("user") || interaction.user;
      const member = await interaction.guild.members.fetch(user.id).catch(() => null);

      const flags = {
        ActiveDeveloper: "🧑‍💻",
        BugHunterLevel1: "🐛",
        BugHunterLevel2: "🐛",
        CertifiedModerator: "🛡️",
        HypeSquadOnlineHouse1: "🏠",
        HypeSquadOnlineHouse2: "🏠",
        HypeSquadOnlineHouse3: "🏠",
        Hypesquad: "🏠",
        Partner: "💎",
        PremiumEarlySupporter: "❤️",
        Staff: "👥",
        VerifiedBot: "✅",
        VerifiedDeveloper: "✅",
      };

      const badges = user.flags
        ? user.flags.toArray().map((f) => flags[f] || f).join(" ")
        : "None";

      const roles = member
        ? member.roles.cache
            .filter((r) => r.id !== interaction.guild.id)
            .sort((a, b) => b.position - a.position)
            .map((r) => r.toString())
            .slice(0, 10)
            .join(" ") || "None"
        : "N/A";

      const embed = new EmbedBuilder()
        .setTitle(`${user.username}'s Info`)
        .setThumbnail(user.displayAvatarURL({ size: 256 }))
        .addFields(
          { name: "Username", value: `${user.tag}`, inline: true },
          { name: "ID", value: `\`${user.id}\``, inline: true },
          {
            name: "Account Created",
            value: time(user.createdAt, "F"),
            inline: true,
          },
          {
            name: "Joined Server",
            value: member ? time(member.joinedAt, "F") : "Unknown",
            inline: true,
          },
          {
            name: "Badges",
            value: badges,
            inline: true,
          },
          {
            name: `Roles (${member ? member.roles.cache.size - 1 : 0})`,
            value: roles,
            inline: false,
          }
        )
        .setColor(config.colors.primary)
        .setFooter({ text: config.name })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("[userinfo]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Failed to fetch user info.")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
