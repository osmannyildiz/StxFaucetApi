import express from "express";
import { router } from "./router";

export const app = express();

// Middlewares
app.use(express.json());

// Routes
app.use("/api", router);
