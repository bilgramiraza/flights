import { NextFunction, Request, Response } from "express";
import { newEntrySchema } from "./schema";
import z from "zod";

export const newDiaryParser = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    newEntrySchema.parse(req.body);
    next();
  } catch (err) {
    next(err);
  }
};

export const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};
