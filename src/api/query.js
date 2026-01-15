import express from "express";
import db from "../db/db.js";

const router = express.Router();

router.post("/query", async (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ error: "Query is required" });
  }

  /**
   * STEP 1: (Simplified) Retrieve recent chunks
   * In a real system:
   *  - temporal filtering
   *  - vector search
   *  - hybrid ranking
   */

  const chunks = db
    .prepare(
      `
    SELECT text
    FROM memory_chunks
    ORDER BY rowid DESC
    LIMIT 5
  `
    )
    .all();

  const context = chunks.map((c) => c.text).join("\n");

  /**
   * STEP 2: LLM synthesis (mocked)
   */
  const answer = mockLLM(query, context);

  return res.json({ answer });
});

function mockLLM(query, context) {
  return `Based on your stored information, the system found the following relevant points:\n${context}`;
}

export default router;
