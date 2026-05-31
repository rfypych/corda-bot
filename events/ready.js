// ============================================================
// 0xrphy Bot v2 — Ready Event
// ============================================================

const chalk = require("chalk");

module.exports = {
  name: "ready",
  once: true,

  /**
   * @param {import("discord.js").Client} client
   */
  execute(client) {
    // ---- ASCII Art Banner ----
    const banner = `
  █████╗ ██████╗ ██████╗  █████╗
 ██╔══██╗██╔══██╗██╔══██╗██╔══██╗
 ███████║██████╔╝██║  ██║███████║
 ██╔══██║██╔══██╗██║  ██║██╔══██║
 ██║  ██║██║  ██║██████╔╝██║  ██║
 ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝
           Bot v${client.config.version}
`;
    console.log(chalk.cyan(banner));

    // ---- Statistics ----
    const guilds = client.guilds.cache.size;
    const members = client.users.cache.size;
    const channels = client.channels.cache.size;
    const ping = client.ws.ping;
    const commands = client.commands.size;
    const instructions = Object.keys(client.data.instructions).length;

    console.log(chalk.green(`  🌐 Guilds:     ${chalk.bold(guilds)}`));
    console.log(chalk.green(`  👥 Members:    ${chalk.bold(members)}`));
    console.log(chalk.green(`  📡 Channels:   ${chalk.bold(channels)}`));
    console.log(chalk.green(`  🏓 Ping:       ${chalk.bold(ping)}ms`));
    console.log(chalk.green(`  ⏱  Uptime:     ${chalk.bold("Online")}`));
    console.log(chalk.green(`  📋 Commands:   ${chalk.bold(commands)}`));
    console.log(chalk.green(`  📝 Instructions: ${chalk.bold(instructions)}`));
    console.log(chalk.yellow("──────────────────────────────────────"));

    // ---- Log active system instructions ----
    if (instructions > 0) {
      console.log(chalk.magenta(`[INSTRUCTIONS] Active system instructions:`));
      for (const [guildId, instruction] of Object.entries(client.data.instructions)) {
        const guild = client.guilds.cache.get(guildId);
        const name = guild ? guild.name : guildId;
        console.log(chalk.magenta(`  → ${name} (${guildId}): "${instruction.substring(0, 60)}..."`));
      }
      console.log(chalk.yellow("──────────────────────────────────────"));
    }

    console.log(chalk.green.bold("  ✅ Bot is online and ready!\n"));

    // ---- Presence ----
    client.user.setActivity(`Watching over ${guilds} servers`, {
      type: 3, // Watching
    });
  },
};
