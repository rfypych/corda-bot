// ============================================================
// 0xrphy Bot v2 — Poll Command
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");

const POLL_EMOJIS = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];

module.exports = {
  data: new SlashCommandBuilder()
    .setName("poll")
    .setDescription("Create a reaction poll")
    .addStringOption((opt) =>
      opt.setName("question").setDescription("The poll question").setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName("option1").setDescription("Option 1").setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName("option2").setDescription("Option 2").setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName("option3").setDescription("Option 3")
    )
    .addStringOption((opt) =>
      opt.setName("option4").setDescription("Option 4")
    )
    .addStringOption((opt) =>
      opt.setName("option5").setDescription("Option 5")
    )
    .addStringOption((opt) =>
      opt.setName("option6").setDescription("Option 6")
    )
    .addStringOption((opt) =>
      opt.setName("option7").setDescription("Option 7")
    )
    .addStringOption((opt) =>
      opt.setName("option8").setDescription("Option 8")
    )
    .addStringOption((opt) =>
      opt.setName("option9").setDescription("Option 9")
    )
    .addStringOption((opt) =>
      opt.setName("option10").setDescription("Option 10")
    ),

  category: "Utility",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const question = interaction.options.getString("question");
      const options = [];

      // Collect options dynamically
      for (let i = 1; i <= 10; i++) {
        const opt = interaction.options.getString(`option${i}`);
        if (opt) options.push(opt);
      }

      if (options.length < 2) {
        return interaction.reply({
          embeds: [new EmbedBuilder()
            .setTitle("❌ Error")
            .setDescription("You need at least 2 options for a poll.")
            .setColor(config.colors.error)
            .setFooter({ text: config.name })
            .setTimestamp()],
          ephemeral: true,
        });
      }

      const pollLines = options
        .map((opt, i) => `${POLL_EMOJIS[i]} ${opt}`)
        .join("\n");

      const embed = new EmbedBuilder()
        .setTitle(`📊 ${question}`)
        .setDescription(pollLines)
        .setColor(config.colors.primary)
        .setFooter({ text: `Poll by ${interaction.user.tag} \u2022 ${config.name}` })
        .setTimestamp();

      const message = await interaction.reply({ embeds: [embed], fetchReply: true });

      // Add reactions for each option
      for (let i = 0; i < options.length; i++) {
        await message.react(POLL_EMOJIS[i]);
      }
    } catch (err) {
      console.error("[poll]", err);
      return interaction.reply({
        embeds: [new EmbedBuilder()
          .setTitle("❌ Error")
          .setDescription("Failed to create poll.")
          .setColor(config.colors.error)
          .setFooter({ text: config.name })
          .setTimestamp()],
        ephemeral: true,
      });
    }
  },
};
