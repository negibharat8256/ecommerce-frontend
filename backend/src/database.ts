import Database from "better-sqlite3";
import bcrypt from "bcryptjs";

export const database = new Database("ecommerce.db");

database.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    total REAL NOT NULL,
    items TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

const demo = database.prepare("SELECT id FROM users WHERE email = ?").get("demo@eshop.com");
if (!demo) {
  const passwordHash = bcrypt.hashSync("Demo1234!", 12);
  database.prepare(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
  ).run("Demo User", "demo@eshop.com", passwordHash);
}
