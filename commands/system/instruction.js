// ============================================================
// 0xrphy Bot v2 — INSTRUCTION Command (MOST IMPORTANT FEATURE)
// ============================================================
// This is the core system-instructions feature of the bot.
// Allows the OWNER to set per-guild system instructions that
// shape bot behavior. Instructions are stored in JSON (no DB).
// ============================================================

const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config");
const storage = require("../../utils/storage");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("instruction")
    .setDescription("Manage system instructions for this guild")
    .addSubcommand((sub) =>
      sub
        .setName("set")
        .setDescription("Set a system instruction (OWNER ONLY)")
        .addStringOption((opt) =>
          opt
            .setName("text")
            .setDescription("The system instruction text")
            .setRequired(true)
            .setMaxLength(2000)
        )
    )
    .addSubcommand((sub) =>
      sub
        .setName("view")
        .setDescription("View the current system instruction")
    )
    .addSubcommand((sub) =>
      sub
        .setName("clear")
        .setDescription("Clear the system instruction (OWNER ONLY)")
    ),

  category: "System",

  /**
   * @param {import("discord.js").Interaction} interaction
   * @param {import("discord.js").Client} client
   */
  async execute(interaction, client) {
    try {
      const subcommand = interaction.options.getSubcommand();
      const guildId = interaction.guild.id;
      const ownerId = process.env.OWNER_ID;

      // ---- /instruction set <text> ----
      if (subcommand === "set") {
        // OWNER ONLY check
        if (interaction.user.id !== ownerId) {
          return interaction.reply({
            embeds: [
              new EmbedBuilder()
                .setTitle("⛔ Access Denied")
                .setDescription("Only the bot **OWNER** can set system instructions.")
                .setColor(config.colors.error)
                .setFooter({ text: config.name })
                .setTimestamp(),
            ],
            ephemeral: true,
          });
        }

        const text = interaction.options.getString("text");

        // Save to JSON file and update client cache
        storage.setGuildData("instructions", guildId, text);
        client.data.instructions[guildId] = text;

        const embed = new EmbedBuilder()
          .setTitle("✅ System Instruction Set")
          .setDescription(
            `The system instruction for this guild has been **saved**.\n\n` +
            `> ${text.substring(0, 500)}${text.length > 500 ? "..." : ""}`
          )
          .addFields({
            name: "Guild ID",
            value: `\`${guildId}\``,
            inline: true,
          })
          .addFields({
            name: "Length",
            value: `${text.length} characters`,
            inline: true,
          })
          .setColor(config.colors.success)
          .setFooter({ text: config.name })
          .setTimestamp();

        console.log(`[INSTRUCTION] SET in ${interaction.guild.name} (${guildId}): "${text.substring(0, 80)}..."`);

        return interaction.reply({ embeds: [embed] });
      }

      // ---- /instruction view ----
      if (subcommand === "view") {
        const instruction = client.data.instructions[guildId];

        if (!instruction) {
          return interaction.reply({
            embeds: [
              new EmbedBuilder()
                .setTitle("📝 System Instruction")
                .setDescription("No system instruction has been set for this guild.")
                .addFields({
                  name: "How to set",
                  value: "Ask the bot owner to use `/instruction set <text>`",
                  inline: false,
                })
                .setColor(config.colors.info)
                .setFooter({ text: config.name })
                .setTimestamp(),
            ],
          });
        }

        const embed = new EmbedBuilder()
          .setTitle("📝 Current System Instruction")
          .setDescription(`\`\`\`\n${instruction.substring(0, 1800)}\n\`\`\``)
          .addFields({
            name: "Length",
            value: `${instruction.length} characters`,
            inline: true,
          })
          .addFields({
            name: "Guild",
            value: interaction.guild.name,
            inline: true,
          })
          .setColor(config.colors.primary)
          .setFooter({ text: config.name })
          .setTimestamp();

        return interaction.reply({ embeds: [embed] });
      }

      // ---- /instruction clear ----
      if (subcommand === "clear") {
        // OWNER ONLY check
        if (interaction.user.id !== ownerId) {
          return interaction.reply({
            embeds: [
              new EmbedBuilder()
                .setTitle("⛔ Access Denied")
                .setDescription("Only the bot **OWNER** can clear system instructions.")
                .setColor(config.colors.error)
                .setFooter({ text: config.name })
                .setTimestamp(),
            ],
            ephemeral: true,
          });
        }

        const deleted = storage.deleteGuildData("instructions", guildId);
        delete client.data.instructions[guildId];

        if (deleted) {
          console.log(`[INSTRUCTION] CLEARED in ${interaction.guild.name} (${guildId})`);

          return interaction.reply({
            embeds: [
              new EmbedBuilder()
                .setTitle("✅ Instruction Cleared")
                .setDescription("The system instruction for this guild has been removed.")
                .setColor(config.colors.success)
                .setFooter({ text: config.name })
                .setTimestamp(),
            ],
          });
        } else {
          return interaction.reply({
            embeds: [
              new EmbedBuilder()
                .setTitle("ℹ️ No Instruction")
                .setDescription("There was no system instruction set for this guild.")
                .setColor(config.colors.info)
                .setFooter({ text: config.name })
                .setTimestamp(),
            ],
          });
        }
      }
    } catch (err) {
      console.error("[instruction]", err);
      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setTitle("❌ Error")
            .setDescription("Failed to process instruction command.")
            .setColor(config.colors.error)
            .setFooter({ text: config.name })
            .setTimestamp(),
        ],
        ephemeral: true,
      });
    }
  },
};
