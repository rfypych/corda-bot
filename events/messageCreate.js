// ============================================================
// 0xrphy Bot v2 — Message Create Event (Prefix + Bot Mentions)
// ============================================================

const { EmbedBuilder } = require("discord.js");
const config = require("../config");

module.exports = {
  name: "messageCreate",

  /**
   * @param {import("discord.js").Message} message
   * @param {import("discord.js").Client} client
   */
  async execute(message, client) {
    // Ignore bot messages
    if (message.author.bot) return;

    // ---- Bot Mention Handler ----
    if (message.mentions.has(client.user.id)) {
      const instruction = client.data.instructions[message.guild.id];

      if (instruction) {
        // System instruction exists for this guild — respond following it
        const response = new EmbedBuilder()
          .setTitle(`${config.emojis.bot} System Instruction Active`)
          .setDescription(
            `> *${instruction.substring(0, 500)}${instruction.length > 500 ? "..." : ""}*\n\n` +
            `I'm following the system instruction set for this server. Use \`/instruction view\` to see the full instruction.`
          )
          .setColor(config.colors.primary)
          .setFooter({ text: config.name })
          .setTimestamp();

        message.reply({ embeds: [response] });
      } else {
        // No system instruction — show help
        const helpEmbed = new EmbedBuilder()
          .setTitle(`${config.emojis.bot} Hello! I'm ${config.name}`)
          .setDescription(
            "I'm here to help moderate and manage this server.\n\n" +
            "Use `/help` to see all available commands.\n" +
            "Use `/instruction set <text>` (Owner only) to set a system instruction."
          )
          .setColor(config.colors.primary)
          .setFooter({ text: config.name })
          .setTimestamp();

        message.reply({ embeds: [helpEmbed] });
      }
      return;
    }

    // ---- Prefix Command Handler ----
    const prefix = process.env.BOT_PREFIX || "!";
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/\s+/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);
    if (!command) return;

    try {
      // Create a pseudo-interaction object for prefix commands
      // Most commands use slash interactions, so prefix is best-effort
      await command.execute({ 
        user: message.author, 
        member: message.member, 
        guild: message.guild, 
        channel: message.channel,
        reply: (opts) => message.reply(opts),
        deferReply: () => Promise.resolve(),
        editReply: (opts) => message.reply(opts),
        options: {
          getSubcommand: () => null,
          getString: (name) => args.find(() => true), // crude
          getUser: () => message.mentions.users.first(),
          getInteger: (name) => parseInt(args[0]) || null,
        },
        isChatInputCommand: () => true,
        replied: false,
        deferred: false,
      }, client);
    } catch (error) {
      console.error(`[PREFIX] Command "${commandName}" failed:`, error.message);
    }
  },
};
