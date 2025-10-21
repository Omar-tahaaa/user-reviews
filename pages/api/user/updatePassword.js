import { updateUserPasswordService } from "@/src/services/userService";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ message: "Method not allowed" });
    }

    return await postHandler(req, res);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to connect to DB", error: error.message });
  }
}

async function postHandler(req, res) {
  const { userId, newPassword } = req.body;
  if (!userId || !newPassword) {
    return res.status(400).json({ message: "Missing userId or newPassword" });
  }
  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const user = await updateUserPasswordService(userId, hashedPassword);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating password" });
  }
}
