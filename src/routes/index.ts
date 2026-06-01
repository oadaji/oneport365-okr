import { Router, Request, Response } from "express";
import { generateToken } from "../middleware/auth";
import { healthRouter } from "./health";
import { objectivesRouter } from "./objectives";
import { keyResultsRouter } from "./key-results";
import { teamsRouter } from "./teams";
import { dashboardRouter } from "./dashboard";
import { mediaRouter } from "./media";
import { checkInsRouter } from "./check-ins";

const router = Router();

// Auth login
router.post("/auth/login", (req: Request, res: Response) => {
  const { password } = req.body;
  const appPassword = process.env.APP_PASSWORD;
  if (!appPassword || password === appPassword) {
    const token = generateToken(password || "");
    res.json({ token });
  } else {
    res.status(401).json({ error: "Invalid password" });
  }
});

router.use(healthRouter);
router.use(objectivesRouter);
router.use(keyResultsRouter);
router.use(teamsRouter);
router.use(dashboardRouter);
router.use(mediaRouter);
router.use(checkInsRouter);

export { router };
