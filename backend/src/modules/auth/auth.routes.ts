import { Router } from "express";
import { login, register, me } from "./auth.controller";
import { requireAuth } from "../../middleware/auth";

export const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.get("/me", requireAuth, me);
