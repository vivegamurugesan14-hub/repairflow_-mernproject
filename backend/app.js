
import express from "express";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";

import userRouter from "./route/userRouter.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

// Read JSON request body
app.use(express.json());

// Security headers
app.use(helmet());
app.use(express.json({ limit: "10kb" }));
// Allow frontend communication
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

// Simple test API
app.get("/", (req, res) => {
  res.json({
    message: "RepairFlow API Server Running"
  });
});

// User API routes
app.use("/api/users", userRouter);

// Unknown route handling
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Global error handler (must be last)
app.use(errorHandler);

export default app;
