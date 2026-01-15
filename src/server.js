import express from "express";
import cors from "cors";
import audioRoutes from "./api/audio.js";
import queryRoutes from "./api/query.js";
import "./workers/audioWorker.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", audioRoutes);
app.use("/api", queryRoutes);

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
