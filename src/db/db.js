import Database from "better-sqlite3";

const db = new Database("second_brain.db");

// MEMORY EVENTS
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS memory_events (
    id TEXT PRIMARY KEY,
    modality TEXT,
    source_path TEXT,
    event_timestamp TEXT,
    ingestion_timestamp TEXT
  )
`
).run();

// MEMORY CHUNKS
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS memory_chunks (
    id TEXT PRIMARY KEY,
    memory_event_id TEXT,
    text TEXT,
    chunk_index INTEGER,
    start_offset REAL,
    end_offset REAL
  )
`
).run();

export default db;
