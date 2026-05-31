// ============================================================
// 0xrphy Bot v2 — Eval Command (Owner Only)
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("eval")
    .setDescription("Execute JavaScript code (OWNER ONLY)")
    .addStringOption((opt) =>
      opt
        .setName("code")
        .setDescription("JavaScript code to execute")
        .setRequired(true)
    ),

  category: "System",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      // OWNER ONLY check
      if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setTitle("⛔ Access Denied")
              .setDescription("Only the bot **OWNER** can use eval.")
              .setColor(config.colors.error)
              .setFooter({ text: config.name })
              .setTimestamp(),
          ],
          ephemeral: true,
        });
      }

      const code = interaction.options.getString("code");

      // Defer since eval can take time
      await interaction.deferReply({ ephemeral: true });

      // Execute in async context with client access
      let result;
      try {
        result = await eval(code);
      } catch (evalError) {
        result = `Error: ${evalError.message}`;
      }

      // Clean and truncate result
      const cleaned = typeof result === "string"
        ? result
        : require("util").inspect(result, { depth: 1 });

      const truncated = cleaned.substring(0, 1900);

      const embed = new EmbedBuilder()
        .setTitle("🧪 Eval Result")
        .addFields(
          {
            name: "📥 Input",
            value: `\`\`\`js\n${code.substring(0, 500)}\n\`\`\``,
            inline: false,
          },
          {
            name: "📤 Output",
            value: `\`\`\`\n${truncated}\n\`\`\``,
            inline: false,
          }
        )
        .setColor(config.colors.primary)
        .setFooter({ text: config.name })
        .setTimestamp();

      return interaction.editReply({ embeds: [embed] });
    } catch (err) {
      console.error("[eval]", err);
      return interaction.editReply({
        content: `❌ Eval error: \`${err.message}\``,
      });
    }
  },
};
