import type { NextFunction, Request, Response } from "express";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  const msg = err?.message ?? "Server error";
  res.status(400).json({ message: msg });
}
