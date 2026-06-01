import { Router, Request, Response } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { Media } from "../models/media";

const uploadsDir = path.join(__dirname, "..", "..", "uploads");

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${crypto.randomUUID()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/png", "image/jpeg", "image/gif", "image/webp", "video/mp4"];
    cb(null, allowed.includes(file.mimetype));
  },
});

const router = Router();

// POST /api/media/upload
router.post("/media/upload", upload.single("file"), async (req: Request, res: Response) => {
  if (!req.file) { res.status(400).json({ error: "No file uploaded" }); return; }

  const media = await Media.create({
    filename: req.file.filename,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    size: req.file.size,
    path: req.file.path,
    caption: req.body.caption || "",
    uploadedBy: req.body.uploadedBy || "",
    targetType: req.body.targetType,
    targetId: req.body.targetId || undefined,
  });

  res.status(201).json(media);
});

// GET /api/media/:id
router.get("/media/:id", async (req: Request, res: Response) => {
  const media = await Media.findById(req.params.id);
  if (!media) { res.status(404).json({ error: "Not found" }); return; }

  const filePath = path.join(uploadsDir, media.filename);
  if (!fs.existsSync(filePath)) { res.status(404).json({ error: "File not found" }); return; }

  res.set("Content-Type", media.mimeType);
  res.set("Cache-Control", "public, max-age=86400");
  res.sendFile(filePath);
});

// GET /api/media?targetType=objective&targetId=xxx
router.get("/media", async (req: Request, res: Response) => {
  const filter: Record<string, string> = {};
  if (req.query.targetType) filter.targetType = req.query.targetType as string;
  if (req.query.targetId) filter.targetId = req.query.targetId as string;
  const media = await Media.find(filter).sort({ createdAt: -1 });
  res.json(media);
});

// DELETE /api/media/:id
router.delete("/media/:id", async (req: Request, res: Response) => {
  const media = await Media.findByIdAndDelete(req.params.id);
  if (media) {
    const filePath = path.join(uploadsDir, media.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
  res.json({ ok: true });
});

export { router as mediaRouter };
