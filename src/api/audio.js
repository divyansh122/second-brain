import express from "express";
import multer from "multer";
import { v4 as uuid } from "uuid";
import db from "../db/db.js";
import { saveAudio } from "../services/storage.js";
import fs from "fs";

const router = express.Router();
const upload = multer();

router.post("/ingest/audio", upload.single("file"), (req, res) => {
  console.log(req.file);

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const audioPath = saveAudio(req.file.buffer);
  const memoryEventId = uuid();

  db.prepare(
    `
    INSERT INTO memory_events 
    (id, modality, source_path, event_timestamp, ingestion_timestamp)
    VALUES (?, ?, ?, ?, ?)
  `
  ).run(
    memoryEventId,
    "audio",
    audioPath,
    new Date().toISOString(),
    new Date().toISOString()
  );

  // enqueue job (simple file-based queue)
  const jobs = JSON.parse(fs.readFileSync("jobs/audio.json", "utf-8"));
  jobs.push({ memoryEventId });
  fs.writeFileSync("jobs/audio.json", JSON.stringify(jobs));

  return res.status(202).json({
    status: "accepted",
    memoryEventId,
  });
});

export default router;
