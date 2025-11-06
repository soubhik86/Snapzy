import express from "express";
import { register, login } from "../controllers/authController.js";
import uploadImage from "../helpers/uploadImage.js";
const router = express.Router();

router.post("/register", uploadImage.single("avatar"), register);
router.post("/login", login);

export default router;
