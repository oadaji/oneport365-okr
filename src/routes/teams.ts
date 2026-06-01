import { Router, Request, Response } from "express";
import { Team } from "../models/team";

const router = Router();

router.get("/teams", async (_req: Request, res: Response) => {
  const teams = await Team.find().sort({ name: 1 });
  res.json(teams);
});

router.post("/teams", async (req: Request, res: Response) => {
  const team = await Team.create(req.body);
  res.status(201).json(team);
});

router.put("/teams/:id", async (req: Request, res: Response) => {
  const team = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!team) { res.status(404).json({ error: "Not found" }); return; }
  res.json(team);
});

router.delete("/teams/:id", async (req: Request, res: Response) => {
  await Team.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export { router as teamsRouter };
