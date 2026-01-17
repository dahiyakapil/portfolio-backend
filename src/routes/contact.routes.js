import express from "express";
import rateLimit from "express-rate-limit";
import { sendMessage } from "../controllers/contact.controller.js";

const router = express.Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
});

router.post("/", limiter, sendMessage);

export default router;
