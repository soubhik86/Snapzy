import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { followUser, unfollowUser } from "../controllers/userController.js";

const router = express.Router();

router.post("/follow/:id", protect, followUser);
router.delete("/unfollow/:id", protect, unfollowUser);

export default router;
