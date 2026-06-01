import { Request, Response, NextFunction } from "express";
import crypto from "crypto";

const HMAC_SECRET = "oneport365-okr-auth";

export function generateToken(password: string): string {
  return crypto.createHmac("sha256", HMAC_SECRET).update(password).digest("hex");
}

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const appPassword = process.env.APP_PASSWORD;

  if (!appPassword) { next(); return; }
  if (req.path === "/api/health") { next(); return; }
  if (req.path === "/api/auth/login" && req.method === "POST") { next(); return; }
  if (!req.path.startsWith("/api/")) { next(); return; }

  const token = req.headers["x-app-token"] as string;
  const expectedToken = generateToken(appPassword);

  if (token === expectedToken) { next(); return; }

  res.status(401).json({ error: "Unauthorized" });
}
