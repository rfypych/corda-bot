// ============================================================
// 0xrphy Bot v2 — Help Command (Paginated by Category)
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("View all available commands")
    .addStringOption((opt) =>
      opt
        .setName("category")
        .setDescription("Filter by category")
        .setRequired(false)
        .addChoices(
          ...config.categories.map((cat) => ({
            name: `${cat.emoji} ${cat.name}`,
            value: cat.name.toLowerCase(),
          }))
        )
    ),

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const category = interaction.options.getString("category");

      // ---- Show single category ----
      if (category) {
        const catConfig = config.categories.find(
          (c) => c.name.toLowerCase() === category
        );
        const commands = client.commandArray.filter((cmd) => {
          const loaded = client.commands.get(cmd.name);
          if (!loaded || !loaded.category) return false;
          return loaded.category.toLowerCase() === category;
        });

        if (commands.length === 0) {
          return interaction.reply({
            embeds: [
              new EmbedBuilder()
                .setTitle(`${catConfig.emoji} ${catConfig.name}`)
                .setDescription("No commands found in this category.")
                .setColor(config.colors.primary)
                .setFooter({ text: config.name })
                .setTimestamp(),
            ],
          });
        }

        const desc = commands
          .map((cmd) => `**\`/${cmd.name}\`** — ${cmd.description}`)
          .join("\n");

        return interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setTitle(`${catConfig.emoji} ${catConfig.name} Commands`)
              .setDescription(desc)
              .setColor(config.colors.primary)
              .setFooter({ text: config.name })
              .setTimestamp(),
          ],
        });
      }

      // ---- Show all categories (overview) ----
      const embed = new EmbedBuilder()
        .setTitle(`${config.emojis.bot} ${config.name} Help`)
        .setDescription(
          `**Version:** ${config.version} | **Commands:** ${client.commands.size}\n\n` +
          "Use `/help <category>` to see commands in a category.\n" +
          "Use `/instruction view` to check system instructions."
        )
        .setColor(config.colors.primary)
        .setFooter({ text: config.name })
        .setTimestamp();

      for (const cat of config.categories) {
        const count = client.commandArray.filter((cmd) => {
          const loaded = client.commands.get(cmd.name);
          return loaded && loaded.category && loaded.category.toLowerCase() === cat.name.toLowerCase();
        }).length;

        embed.addFields({
          name: `${cat.emoji} ${cat.name}`,
          value: `${cat.description} (${count} commands)`,
          inline: false,
        });
      }

      return interaction.reply({ embeds: [embed] });
    } catch (err) {
      console.error("[help]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Failed to display help.")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
