// ============================================================
// 0xrphy Bot v2 — Bot Info Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const ms = require("ms");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("botinfo")
    .setDescription("View bot statistics and information"),

  category: "System",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const uptime = ms(client.uptime, { long: true });
      const memory = Math.round(process.memoryUsage().heapUsed / 1024 / 1024);
      const nodeVersion = process.version;
      const guilds = client.guilds.cache.size;
      const users = client.users.cache.size;

      // Count total members across all guilds
      let totalMembers = 0;
      for (const [, guild] of client.guilds.cache) {
        totalMembers += guild.memberCount;
      }

      const embed = new EmbedBuilder()
        .setTitle(`${config.emojis.bot} ${config.name} — Info`)
        .addFields(
          { name: "Version", value: `v${config.version}`, inline: true },
          { name: "Node.js", value: nodeVersion, inline: true },
          { name: "Discord.js", value: "v14", inline: true },
          { name: "Uptime", value: uptime, inline: true },
          { name: "Memory", value: `${memory} MB`, inline: true },
          { name: "Ping", value: `${client.ws.ping}ms`, inline: true },
          { name: "Guilds", value: `${guilds}`, inline: true },
          { name: "Cached Users", value: `${users}`, inline: true },
          { name: "Total Members", value: `${totalMembers}`, inline: true }
        )
        .setColor(config.colors.primary)
        .setFooter({ text: config.name })
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("[botinfo]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Failed to fetch bot info.")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
