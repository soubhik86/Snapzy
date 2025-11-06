import prisma from "../prismaClient.js";

export const addComment = async (req, res) => {
  try {
    const { postId, content } = req.body;
    const comment = await prisma.comment.create({
      data: { content, postId: parseInt(postId), authorId: req.user.id },
    });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: "Error adding comment" });
  }
};
