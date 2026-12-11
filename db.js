@'
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./internships.db", (err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("Database connected successfully");
    }
});

db.run(`
    CREATE TABLE IF NOT EXISTS internships (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_name TEXT NOT NULL,
        company_name TEXT NOT NULL,
        role TEXT NOT NULL,
        duration INTEGER NOT NULL,
        status TEXT DEFAULT 'Applied',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`, (err) => {
    if (err) {
        console.log("Table creation failed:", err.message);
    } else {
        console.log("Database created successfully");
    }
});

module.exports = db;
'@ | Set-Content .\database\db.js


