import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { createPost, getAllPosts } from "../controllers/postController.js";
import uploadImage from "../helpers/uploadImage.js";

const router = express.Router();

router.post("/", protect, uploadImage.single("image"), createPost);
router.get("/", protect, getAllPosts);

export default router;
