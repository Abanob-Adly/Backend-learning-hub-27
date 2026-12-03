import { Router } from "express";
import {
  getAllTreasures,
  createTreasure,
  getTreasureById,
} from "../controllers/treasure.controller";
import { authMiddleware, requireRole } from "../middleware/auth";
import { validateTreasure } from "../middleware/validateTreasure";

const router = Router();

router.get("/", getAllTreasures);
router.post(
  "/",
  authMiddleware,
  requireRole("admin"),
  validateTreasure,
  createTreasure,
);
router.get("/:id", getTreasureById);

export default router;
