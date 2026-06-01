import express from "express";
import cors from "cors";
import path from "path";
import { authMiddleware } from "./middleware/auth";
import { router as apiRouter } from "./routes/index";

const app = express();

app.use(cors());
app.use(express.json());
app.use(authMiddleware);

// Serve uploaded media
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// API routes
app.use("/api", apiRouter);

// Serve React frontend in production
const clientBuild = path.join(__dirname, "..", "client", "build");
app.use(express.static(clientBuild));
app.get("/{*splat}", (_req, res) => {
  res.sendFile(path.join(clientBuild, "index.html"));
});

export { app };
