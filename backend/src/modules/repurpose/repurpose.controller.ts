import type { Response } from "express";
import { z } from "zod";
import type { AuthedRequest } from "../../middleware/auth";
import { generateOutputs } from "./repurpose.service";

const Schema = z.object({ inputUrl: z.string().url() });

export async function generate(req: AuthedRequest, res: Response) {
  const { inputUrl } = Schema.parse(req.body);
  const data = await generateOutputs({ userId: req.userId!, inputUrl });
  res.json(data);
}
