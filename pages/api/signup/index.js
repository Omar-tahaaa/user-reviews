import bcrypt from "bcryptjs";
import { createUserService } from "@/src/services/userService";

export default async function handler(req, res) {
  try {
    return await postHandler(req, res);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to connect to DB", error: error.message });
  }
}

async function postHandler(req, res) {
  try {
    const { name, email, password } = req.body;

    const hashedPssword = await bcrypt.hash(password, 10);

    const userService = await createUserService(name, email, hashedPssword);
    return res
      .status(200)
      .json({ message: "user created successfully", userService });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}
