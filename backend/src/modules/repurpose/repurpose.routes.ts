import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { generate } from "./repurpose.controller";

export const repurposeRoutes = Router();

repurposeRoutes.post("/generate", requireAuth, generate);
