import prisma from "../prismaClient.js";

// ✅ Like a post
export const likePost = async (req, res) => {
  try {
    const { postId } = req.params;

    // Check if already liked
    const existingLike = await prisma.like.findFirst({
      where: {
        postId: parseInt(postId),
        userId: req.user.id,
      },
    });

    if (existingLike) {
      return res.status(400).json({ message: "You already liked this post." });
    }

    const like = await prisma.like.create({
      data: {
        postId: parseInt(postId),
        userId: req.user.id,
      },
    });

    res.status(201).json({ message: "Post liked successfully", like });
  } catch (error) {
    console.error("Error liking post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Unlike a post
export const unlikePost = async (req, res) => {
  try {
    const { postId } = req.params;

    const deleted = await prisma.like.deleteMany({
      where: {
        postId: parseInt(postId),
        userId: req.user.id,
      },
    });

    if (deleted.count === 0) {
      return res.status(404).json({ message: "You haven't liked this post." });
    }

    res.json({ message: "Post unliked successfully" });
  } catch (error) {
    console.error("Error unliking post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Get all likes of a post
export const getPostLikes = async (req, res) => {
  try {
    const { postId } = req.params;

    const likes = await prisma.like.findMany({
      where: { postId: parseInt(postId) },
      include: { user: { select: { id: true, name: true } } },
    });

    res.json({
      totalLikes: likes.length,
      users: likes.map((l) => l.user),
    });
  } catch (error) {
    console.error("Error getting likes:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
