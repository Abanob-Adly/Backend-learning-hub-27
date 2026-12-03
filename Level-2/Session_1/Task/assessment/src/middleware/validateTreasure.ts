import { Request, Response, NextFunction } from "express";

export const validateTreasure = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // TODO: check name (string), category (string), value (number) exist and have the right types
  const { name, category, value } = req.body;
  if (typeof name !== "string" || name.trim().length === 0) {
    res.status(400).json({ message: "Invalid treasure data" });
    return;
  }

  if (typeof category !== "string" || category.trim().length === 0) {
    res.status(400).json({ message: "Invalid treasure data" });
    return;
  }

  if (typeof value !== "number" || Number.isNaN(value)) {
    res.status(400).json({ message: "Invalid treasure data" });
    return;
  }
  // TODO: otherwise next()
  next();
};
