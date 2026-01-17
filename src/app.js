import "dotenv/config"; 
import express from "express";
import cors from "cors";
import helmet from "helmet";
import contactRoutes from "./routes/contact.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(helmet());
app.use(cors({
  origin: ["http://localhost:5173", "https://kapilz.vercel.app/"],
}));
app.use(express.json({ limit: "10kb" }));

app.use("/api/contact", contactRoutes);

app.use(errorHandler);

export default app;
