import fs from "fs";
import db from "../db/db.js";
import { transcribeAudio } from "../services/transcription.js";
import { generateEmbedding } from "../services/embedding.js";
import { v4 as uuid } from "uuid";

setInterval(async () => {
  const jobs = JSON.parse(fs.readFileSync("jobs/audio.json", "utf-8"));
  if (jobs.length === 0) return;

  const job = jobs.shift();
  fs.writeFileSync("jobs/audio.json", JSON.stringify(jobs));

  const event = db
    .prepare("SELECT * FROM memory_events WHERE id = ?")
    .get(job.memoryEventId);

  const transcript = await transcribeAudio(event.source_path);

  transcript.segments.forEach((seg, index) => {
    const chunkId = uuid();

    db.prepare(
      `
      INSERT INTO memory_chunks
      (id, memory_event_id, text, chunk_index, start_offset, end_offset)
      VALUES (?, ?, ?, ?, ?, ?)
    `
    ).run(chunkId, event.id, seg.text, index, seg.start, seg.end);

    generateEmbedding(seg.text); // mocked
  });

  console.log(`Processed audio event ${event.id}`);
}, 3000);
