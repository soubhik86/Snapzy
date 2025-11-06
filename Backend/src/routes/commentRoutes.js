import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { addComment } from "../controllers/commentController.js";

const router = express.Router();
router.post("/", protect, addComment);

export default router;
