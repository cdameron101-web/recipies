import "dotenv/config";
import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import mealdbRouter from "./routes/mealdb.js";

const PORT = Number(process.env.PORT) || 5174;
const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ?? ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
  })
);
app.use(compression());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", mealdbRouter);

// Global error handler — never leak internal details to the client
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error("[server error]", err.message);
    const isUpstream = err.message.includes("TheMealDB responded with");
    const status = isUpstream ? 502 : 500;
    res.status(status).json({
      error: isUpstream ? "Upstream API error" : "Internal server error",
    });
  }
);

app.listen(PORT, () => {
  console.log(`Recipes API proxy listening on http://localhost:${PORT}`);
});
