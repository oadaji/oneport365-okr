import { Router, Request, Response } from "express";
import { KeyResult } from "../models/key-result";
import { Objective } from "../models/objective";
import { recalcProgress } from "./objectives";

const router = Router();

// POST /api/key-results
router.post("/key-results", async (req: Request, res: Response) => {
  const kr = await KeyResult.create(req.body);
  // Recalculate parent objective progress
  const progress = await recalcProgress(kr.objectiveId.toString());
  await Objective.findByIdAndUpdate(kr.objectiveId, { progress });
  res.status(201).json(kr);
});

// GET /api/key-results/:id
router.get("/key-results/:id", async (req: Request, res: Response) => {
  const kr = await KeyResult.findById(req.params.id);
  if (!kr) { res.status(404).json({ error: "Not found" }); return; }
  res.json(kr);
});

// PUT /api/key-results/:id
router.put("/key-results/:id", async (req: Request, res: Response) => {
  const kr = await KeyResult.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!kr) { res.status(404).json({ error: "Not found" }); return; }

  // Recalculate parent objective progress
  const progress = await recalcProgress(kr.objectiveId.toString());
  await Objective.findByIdAndUpdate(kr.objectiveId, { progress });

  // Auto-update status if completed
  if (kr.currentValue >= kr.targetValue && kr.status !== "completed") {
    kr.status = "completed";
    await kr.save();
  }

  res.json(kr);
});

// PUT /api/key-results/:id/progress — quick update just the value
router.put("/key-results/:id/progress", async (req: Request, res: Response) => {
  const { currentValue } = req.body;
  const kr = await KeyResult.findById(req.params.id);
  if (!kr) { res.status(404).json({ error: "Not found" }); return; }

  kr.currentValue = currentValue;
  if (currentValue >= kr.targetValue) kr.status = "completed";
  await kr.save();

  const progress = await recalcProgress(kr.objectiveId.toString());
  await Objective.findByIdAndUpdate(kr.objectiveId, { progress });

  res.json({ ok: true, progress, kr });
});

// DELETE /api/key-results/:id
router.delete("/key-results/:id", async (req: Request, res: Response) => {
  const kr = await KeyResult.findByIdAndDelete(req.params.id);
  if (kr) {
    const progress = await recalcProgress(kr.objectiveId.toString());
    await Objective.findByIdAndUpdate(kr.objectiveId, { progress });
  }
  res.json({ ok: true });
});

export { router as keyResultsRouter };
