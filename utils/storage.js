// ============================================================
// 0xrphy Bot v2 — JSON File Storage (NO MongoDB)
// ============================================================

const fs = require("fs");
const path = require("path");

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, "..", "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

/**
 * Load a JSON file from data/ directory
 * @param {string} filename — e.g. "instructions" (without .json)
 * @returns {Object}
 */
function loadJSON(filename) {
  const filePath = path.join(DATA_DIR, `${filename}.json`);
  if (!fs.existsSync(filePath)) {
    // Create with empty object
    fs.writeFileSync(filePath, "{}", "utf-8");
    return {};
  }
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error(`[STORAGE] Error reading ${filename}.json:`, err.message);
    return {};
  }
}

/**
 * Save data to a JSON file in data/ directory
 * @param {string} filename
 * @param {Object} data
 */
function saveJSON(filename, data) {
  const filePath = path.join(DATA_DIR, `${filename}.json`);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error(`[STORAGE] Error writing ${filename}.json:`, err.message);
  }
}

/**
 * Get data for a specific guild from a JSON file
 * @param {string} filename
 * @param {string} guildId
 * @returns {*}
 */
function getGuildData(filename, guildId) {
  const data = loadJSON(filename);
  return data[guildId] || null;
}

/**
 * Set data for a specific guild in a JSON file
 * @param {string} filename
 * @param {string} guildId
 * @param {*} value
 */
function setGuildData(filename, guildId, value) {
  const data = loadJSON(filename);
  data[guildId] = value;
  saveJSON(filename, data);
}

/**
 * Delete data for a specific guild from a JSON file
 * @param {string} filename
 * @param {string} guildId
 * @returns {boolean} true if deleted, false if not found
 */
function deleteGuildData(filename, guildId) {
  const data = loadJSON(filename);
  if (data[guildId] !== undefined) {
    delete data[guildId];
    saveJSON(filename, data);
    return true;
  }
  return false;
}

module.exports = { loadJSON, saveJSON, getGuildData, setGuildData, deleteGuildData };
