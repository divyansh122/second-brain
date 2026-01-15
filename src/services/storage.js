import fs from "fs";
import path from "path";
import { v4 as uuid } from "uuid";

export function saveAudio(fileBuffer) {
  const id = uuid();
  const filePath = path.join("data", "audio", `${id}.mp3`);
  fs.writeFileSync(filePath, fileBuffer);
  return filePath;
}
