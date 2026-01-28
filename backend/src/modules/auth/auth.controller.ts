import type { Request, Response } from "express";
import { z } from "zod";
import { createUser, loginUser, getMe } from "./auth.service";
import type { AuthedRequest } from "../../middleware/auth";

const RegisterSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
const LoginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });

export async function register(req: Request, res: Response) {
  const input = RegisterSchema.parse(req.body);
  const data = await createUser(input);
  res.json(data);
}

export async function login(req: Request, res: Response) {
  const input = LoginSchema.parse(req.body);
  const data = await loginUser(input);
  res.json(data);
}

export async function me(req: AuthedRequest, res: Response) {
  const data = await getMe(req.userId!);
  res.json(data);
}
