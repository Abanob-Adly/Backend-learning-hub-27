import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";
export const getAllTreasures = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    // TODO: read optional req.query.category
    const { category } = req.query;
    // TODO: build filter; Treasure.find(filter)
    const filter: any = {};
    if (category) {
      filter.category = category;
    }
    // TODO: 200 { message, treasures }
    const treasures = await Treasure.find(filter);
    return res
      .status(200)
      .json({ message: "Treasures retrieved successfully", treasures });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const createTreasure = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    // TODO: read name, category, value, description from req.body
    const { name, category, value, description } = req.body;
    // TODO: Treasure.create(...)
    const treasure = await Treasure.create({
      name,
      category,
      value,
      description,
    });
    // TODO: 201 { message, treasure }
    return res
      .status(201)
      .json({ message: "Treasure created successfully", treasure });
    // TODO: wrap in try/catch -> 500
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

// BONUS
export const getTreasureById = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    // TODO: read req.params.id, Treasure.findById
    const { id } = req.params;
    const treasure = await Treasure.findById(id);

    // TODO: not found -> 404
    if (!treasure) {
      return res.status(404).json({ message: "Treasure not found" });
    }
    // TODO: 200 { treasure }
    return res.status(200).json({ treasure });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
