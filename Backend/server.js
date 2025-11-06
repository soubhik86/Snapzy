import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "../Backend/src/routes/authRoutes.js";
import postRoutes from "../Backend/src/routes/postRoutes.js";
import userRoutes from "../Backend/src/routes/userRoutes.js";
import commentRoutes from "../Backend/src/routes/commentRoutes.js";
import likeRoutes from "../Backend/src/routes/likeRoutes.js";
import { PrismaClient } from "@prisma/client"; 

dotenv.config();

const app = express();
const prisma = new PrismaClient();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/likes", likeRoutes);


// ✅ Database connection check
async function connectDB() {
  try {
    await prisma.$connect();
    console.log("✅ Database Connected Successfully!");
  } catch (error) {
    console.error("❌ Database Connection Failed:", error.message);
    process.exit(1);
  }
}

// ✅ Start the server only after DB connects
const PORT = process.env.PORT || 8000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});                 