import type { Response } from "express";
import { z } from "zod";
import type { AuthedRequest } from "../../middleware/auth";
import { publishOutput } from "./publishing.controller.service";

const Schema = z.object({
  outputId: z.string().min(5),
  platform: z.enum(["tiktok", "facebook", "instagram", "x", "linkedin"]),
});

export async function publish(req: AuthedRequest, res: Response) {
  const input = Schema.parse(req.body);
  const data = await publishOutput({ userId: req.userId!, ...input });
  res.json(data);
}
