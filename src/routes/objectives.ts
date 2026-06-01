import { Router, Request, Response } from "express";
import { Objective } from "../models/objective";
import { KeyResult } from "../models/key-result";

const router = Router();

// Recalculate objective progress from its key results
async function recalcProgress(objectiveId: string): Promise<number> {
  const krs = await KeyResult.find({ objectiveId });
  if (krs.length === 0) return 0;

  const total = krs.reduce((sum, kr) => {
    const range = kr.targetValue - kr.startValue;
    if (range === 0) return sum + (kr.currentValue >= kr.targetValue ? 100 : 0);
    const pct = Math.min(100, Math.max(0, ((kr.currentValue - kr.startValue) / range) * 100));
    return sum + pct;
  }, 0);

  return Math.round(total / krs.length);
}

// GET /api/objectives
router.get("/objectives", async (_req: Request, res: Response) => {
  const objectives = await Objective.find()
    .populate("teamId", "name color")
    .populate("coverMediaId", "filename mimeType")
    .sort({ order: 1, createdAt: -1 });
  res.json(objectives);
});

// POST /api/objectives
router.post("/objectives", async (req: Request, res: Response) => {
  const obj = await Objective.create(req.body);
  res.status(201).json(obj);
});

// GET /api/objectives/:id
router.get("/objectives/:id", async (req: Request, res: Response) => {
  const obj = await Objective.findById(req.params.id)
    .populate("teamId", "name color")
    .populate("coverMediaId", "filename mimeType");
  if (!obj) { res.status(404).json({ error: "Not found" }); return; }
  res.json(obj);
});

// PUT /api/objectives/:id
router.put("/objectives/:id", async (req: Request, res: Response) => {
  const obj = await Objective.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!obj) { res.status(404).json({ error: "Not found" }); return; }
  res.json(obj);
});

// DELETE /api/objectives/:id
router.delete("/objectives/:id", async (req: Request, res: Response) => {
  await Objective.findByIdAndDelete(req.params.id);
  await KeyResult.deleteMany({ objectiveId: req.params.id });
  res.json({ ok: true });
});

// GET /api/objectives/:id/key-results
router.get("/objectives/:id/key-results", async (req: Request, res: Response) => {
  const krs = await KeyResult.find({ objectiveId: req.params.id }).sort({ order: 1 });
  res.json(krs);
});

export { router as objectivesRouter, recalcProgress };
