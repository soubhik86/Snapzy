import prisma from "../prismaClient.js";

export const followUser = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.follower.create({
      data: { followerId: req.user.id, followingId: parseInt(id) },
    });
    res.json({ message: "Followed successfully" });
  } catch {
    res.status(500).json({ message: "Error following user" });
  }
};

export const unfollowUser = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.follower.deleteMany({
      where: { followerId: req.user.id, followingId: parseInt(id) },
    });
    res.json({ message: "Unfollowed successfully" });
  } catch {
    res.status(500).json({ message: "Error unfollowing user" });
  }
};
