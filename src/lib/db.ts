
import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "tasks.db");

const globalForDb = globalThis as unknown as {
  db: Database.Database | undefined;
};

const db = globalForDb.db ?? new Database(dbPath);

globalForDb.db = db;

// Create the tasks table if it does not exist
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0
  )
`);

export default db;
