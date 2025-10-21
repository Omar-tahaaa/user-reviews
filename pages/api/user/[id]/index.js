import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]";
import { getUserByIdService, updateUser } from "@/src/services/userService";

export default async function handler(req, res) {
  const { method } = req;
  const userId = req.query.id;
  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  switch (method) {
    case "GET":
      return await getHandler(session, res, userId);
    case "PUT":
      return await putHandler(session, req, res, userId);
    default:
      res.setHeader("Allow", ["GET", "PUT"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function putHandler(session, req, res, userId) {
  try {
    const { name, email, avatar } = req.body;

    if (session.user.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (avatar) updateData.avatar = avatar;

    const result = await updateUser(userId, { name, email, avatar });
    if (!result?.success || !result?.user) {
      const message = result?.message || "Failed to update user";
      return res.status(400).json({ error: message });
    }
    res.status(200).json(result.user);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

async function getHandler(session, res, userId) {
  try {
    const { success, user, message } = await getUserByIdService(userId);

    if (!success || !user) {
      return res.status(404).json({ error: message || "User not found" });
    }
    if (session.user.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }

    // Return the plain user object
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}
