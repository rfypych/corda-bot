// ============================================================
// 0xrphy Bot v2 — Interaction Create Event (Slash Commands)
// ============================================================

const { EmbedBuilder } = require("discord.js");
const config = require("../config");

module.exports = {
  name: "interactionCreate",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    // Only handle slash commands
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction, client);
    } catch (error) {
      console.error(`[ERROR] Command "${interaction.commandName}" failed:`, error);

      const errorEmbed = new EmbedBuilder()
        .setTitle(`${config.emojis.error} Command Error`)
        .setDescription("An unexpected error occurred while executing this command.")
        .addFields({
          name: "Error",
          value: `\`\`\`${error.message.substring(0, 1000)}\`\`\``,
        })
        .setColor(config.colors.error)
        .setFooter({ text: config.name })
        .setTimestamp();

      // Try to reply, or followUp, or just log
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
      } else {
        await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
      }
    }
  },
};
