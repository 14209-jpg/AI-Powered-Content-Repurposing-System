import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { publish } from "./publishing.controller";

export const publishingRoutes = Router();

publishingRoutes.post("/publish", requireAuth, publish);
