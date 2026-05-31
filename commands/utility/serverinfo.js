// ============================================================
// 0xrphy Bot v2 — Server Info Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("serverinfo")
    .setDescription("View information about this server"),

  category: "Utility",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const guild = interaction.guild;

      await guild.members.fetch(); // Ensure members are cached

      const totalMembers = guild.memberCount;
      const bots = guild.members.cache.filter((m) => m.user.bot).size;
      const humans = totalMembers - bots;
      const online = guild.members.cache.filter(
        (m) => m.presence?.status === "online"
      ).size;
      const channels = guild.channels.cache.size;
      const textChannels = guild.channels.cache.filter(
        (c) => c.type === 0 // GUILD_TEXT
      ).size;
      const voiceChannels = guild.channels.cache.filter(
        (c) => c.type === 2 // GUILD_VOICE
      ).size;
      const roles = guild.roles.cache.size;
      const boosts = guild.premiumSubscriptionCount || 0;
      const boostLevel = guild.premiumTier;

      const embed = new EmbedBuilder()
        .setTitle(`${guild.name} — Server Info`)
        .setThumbnail(guild.iconURL({ size: 256 }))
        .addFields(
          {
            name: "📊 General",
            value:
              `**Owner:** <@${guild.ownerId}>\n` +
              `**Created:** <t:${Math.floor(guild.createdTimestamp / 1000)}:F>\n` +
              `**Boost Level:** Tier ${boostLevel} (${boosts} boosts)`,
            inline: true,
          },
          {
            name: "👥 Members",
            value:
              `**Total:** ${totalMembers}\n` +
              `**Humans:** ${humans}\n` +
              `**Bots:** ${bots}`,
            inline: true,
          },
          {
            name: "📡 Channels",
            value:
              `**Total:** ${channels}\n` +
              `**Text:** ${textChannels}\n` +
              `**Voice:** ${voiceChannels}`,
            inline: true,
          },
          {
            name: "🛡️ Other",
            value: `**Roles:** ${roles}\n**Emojis:** ${guild.emojis.cache.size}`,
            inline: true,
          }
        )
        .setColor(config.colors.primary)
        .setFooter({ text: config.name })
        .setTimestamp();

      if (guild.bannerURL()) {
        embed.setImage(guild.bannerURL({ size: 1024 }));
      }

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("[serverinfo]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Failed to fetch server info.")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
