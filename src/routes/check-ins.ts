import { Router, Request, Response } from "express";
import { CheckIn } from "../models/check-in";

const router = Router();

// GET /api/check-ins
router.get("/check-ins", async (req: Request, res: Response) => {
  const filter: Record<string, string> = {};
  if (req.query.targetType) filter.targetType = req.query.targetType as string;
  if (req.query.targetId) filter.targetId = req.query.targetId as string;

  const checkIns = await CheckIn.find(filter)
    .populate("mediaIds", "filename mimeType originalName")
    .sort({ createdAt: -1 });
  res.json(checkIns);
});

// POST /api/check-ins
router.post("/check-ins", async (req: Request, res: Response) => {
  const checkIn = await CheckIn.create(req.body);
  res.status(201).json(checkIn);
});

export { router as checkInsRouter };
