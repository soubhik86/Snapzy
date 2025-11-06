import prisma from "../prismaClient.js";

export const createPost = async (req, res) => {
  try {
    const { content } = req.body;
 const image = req.file ? req.file.filename : null;
    const post = await prisma.post.create({
      data: { content, image, authorId: req.user.id },
    });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: "Error creating post" });
  }
};

export const getAllPosts = async (req, res) => {
  const posts = await prisma.post.findMany({
    include: { author: true, comments: true, likes: true },
  });
  res.json(posts);
};
