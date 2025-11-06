import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { likePost, unlikePost, getPostLikes } from "../controllers/likeController.js";

const router = express.Router();

// Like a post
router.post("/:postId", protect, likePost);

// Unlike a post
router.delete("/:postId", protect, unlikePost);

// Get likes for a post
router.get("/:postId", protect, getPostLikes);

export default router;
