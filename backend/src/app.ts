import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/error";
import { authRoutes } from "./modules/auth/auth.routes";
import { repurposeRoutes } from "./modules/repurpose/repurpose.routes";
import { publishingRoutes } from "./modules/publishing/publishing.routes";

export const app = express();

app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRoutes);
app.use("/repurpose", repurposeRoutes);
app.use("/repurpose", publishingRoutes);

app.use(errorHandler);
