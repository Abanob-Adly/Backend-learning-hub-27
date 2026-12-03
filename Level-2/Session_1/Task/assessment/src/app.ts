import express, { Application } from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";
import { logger } from "./middleware/logger";
import authRouter from "./routes/auth.routes";
import treasureRouter from "./routes/treasure.routes";

const app: Application = express();

// TODO: register express.json()
app.use(express.json());
// TODO: register logger middleware
app.use(logger);
// TODO: GET /health  -> 200 { status: "ok" }
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});
// TODO: mount authRouter on "/auth"
app.use("/auth", authRouter);
// TODO: mount treasureRouter on "/treasures"
app.use("/treasures", treasureRouter);
// TODO: mount swagger UI on "/api-docs"
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;
