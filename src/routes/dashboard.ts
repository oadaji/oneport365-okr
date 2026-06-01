import { Router, Request, Response } from "express";
import { Objective } from "../models/objective";
import { KeyResult } from "../models/key-result";
import { CheckIn } from "../models/check-in";

const router = Router();

router.get("/dashboard", async (req: Request, res: Response) => {
  const period = req.query.period as string | undefined;
  const filter = period ? { period } : {};

  const objectives = await Objective.find(filter);
  const total = objectives.length;
  const avgProgress = total > 0
    ? Math.round(objectives.reduce((s, o) => s + o.progress, 0) / total)
    : 0;

  const statusCounts = {
    on_track: objectives.filter((o) => o.status === "on_track").length,
    at_risk: objectives.filter((o) => o.status === "at_risk").length,
    off_track: objectives.filter((o) => o.status === "off_track").length,
    completed: objectives.filter((o) => o.status === "completed").length,
    draft: objectives.filter((o) => o.status === "draft").length,
  };

  const totalKRs = await KeyResult.countDocuments(
    period ? { objectiveId: { $in: objectives.map((o) => o._id) } } : {}
  );

  const recentCheckIns = await CheckIn.find()
    .populate("mediaIds", "filename mimeType")
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    total,
    avgProgress,
    statusCounts,
    totalKRs,
    recentCheckIns,
  });
});

export { router as dashboardRouter };
