const connectDB = require("../config/database");

async function initializeTable() {

  const db = await connectDB();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullName TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    mobileNumber TEXT NOT NULL UNIQUE,
    isVerified INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
   )
 `);
  await db.exec(`
    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullName TEXT NOT NULL,
      dob TEXT NOT NULL,
      email TEXT NOT NULL,
      mobileNumber TEXT NOT NULL,
      glucose REAL NOT NULL,
      haemoglobin REAL NOT NULL,
      cholesterol REAL NOT NULL,
      remarks TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
 /*await db.exec(`
  ALTER TABLE users
  ADD COLUMN mobileNumber TEXT
`);
await db.exec(`
  ALTER TABLE users
  ADD COLUMN isVerified INTEGER DEFAULT 0
`);
*/
 

  console.log("Patients table ready");
}

module.exports = {
  initializeTable,
};