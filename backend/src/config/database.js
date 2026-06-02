const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

async function connectDB() {
  return open({
    filename: "./database/health_predictor.db",
    driver: sqlite3.Database,
  });
}

module.exports = connectDB;