// ============================================================
// 0xrphy Bot v2 — Permission Checks
// ============================================================

const { EmbedBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../config");

/**
 * Check if the user has a required permission in the current channel
 * @param {import("discord.js").Interaction} interaction
 * @param {PermissionFlagsBits} permission
 * @returns {boolean}
 */
function checkUserPerms(interaction, permission) {
  const memberPerms = interaction.member.permissions;
  if (!memberPerms.has(permission)) {
    const permName = permission.toString().replace("BigInt(", "").replace(")", "").replace("n", "");
    const embed = new EmbedBuilder()
      .setTitle(`${config.emojis.error} Missing Permissions`)
      .setDescription(`You need the **${permName}** permission to use this command.`)
      .setColor(config.colors.error)
      .setFooter({ text: config.name })
      .setTimestamp();
    interaction.reply({ embeds: [embed], ephemeral: true });
    return false;
  }
  return true;
}

/**
 * Check if the bot has a required permission in the current channel
 * @param {import("discord.js").Interaction} interaction
 * @param {PermissionFlagsBits} permission
 * @returns {boolean}
 */
function checkBotPerms(interaction, permission) {
  const botPerms = interaction.appPermissions;
  if (!botPerms.has(permission)) {
    const permName = permission.toString().replace("BigInt(", "").replace(")", "").replace("n", "");
    const embed = new EmbedBuilder()
      .setTitle(`${config.emojis.error} Bot Missing Permissions`)
      .setDescription(`I need the **${permName}** permission to perform this action.`)
      .setColor(config.colors.error)
      .setFooter({ text: config.name })
      .setTimestamp();
    interaction.reply({ embeds: [embed], ephemeral: true });
    return false;
  }
  return true;
}

module.exports = { checkUserPerms, checkBotPerms };
