/**
 * Durable submission storage with pluggable drivers.
 *
 *   file     append one JSON line per accepted submission (default; durable
 *            on any deployment with a persistent volume)
 *   sqlite   node:sqlite database file (Node >= 22.5)
 *   postgres managed database via DATABASE_URL — the serverless-safe choice
 *
 * Never silently discards: failures are logged loudly to stderr.
 */
import { appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const DRIVER = (process.env.ENQUIRY_STORE_DRIVER ?? "file").toLowerCase();

let sqliteDb = null;
let pgPool = null;

async function getSqlite() {
  if (sqliteDb) return sqliteDb;
  const { DatabaseSync } = await import("node:sqlite");
  sqliteDb = new DatabaseSync(process.env.ENQUIRY_SQLITE_PATH ?? "./data/enquiries.db");
  sqliteDb.exec(
    "CREATE TABLE IF NOT EXISTS enquiries (id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT UNIQUE, source TEXT, at TEXT, payload TEXT)"
  );
  return sqliteDb;
}

async function getPg() {
  if (pgPool) return pgPool;
  const { default: pg } = await import("pg");
  pgPool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  await pgPool.query(
    "CREATE TABLE IF NOT EXISTS enquiries (id BIGSERIAL PRIMARY KEY, reference TEXT UNIQUE, source TEXT, at TIMESTAMPTZ, payload JSONB)"
  );
  return pgPool;
}

export async function persist(record) {
  try {
    if (DRIVER === "sqlite") {
      const db = await getSqlite();
      db.prepare("INSERT INTO enquiries (reference, source, at, payload) VALUES (?, ?, ?, ?)").run(
        record.reference, record.source, record.at, JSON.stringify(record)
      );
    } else if (DRIVER === "postgres") {
      const pool = await getPg();
      await pool.query(
        "INSERT INTO enquiries (reference, source, at, payload) VALUES ($1, $2, $3, $4)",
        [record.reference, record.source, record.at, JSON.stringify(record)]
      );
    } else {
      const file = process.env.ENQUIRY_STORE_PATH ?? path.join(process.cwd(), "data", "enquiries.jsonl");
      mkdirSync(path.dirname(file), { recursive: true });
      appendFileSync(file, JSON.stringify(record) + "\n", { encoding: "utf8" });
    }
  } catch (err) {
    // Loud, never silent — the submission content is kept in the log line.
    console.error("[enquiry-store] PERSIST FAILED", DRIVER, err, JSON.stringify(record));
  }
}
