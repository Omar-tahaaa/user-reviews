import * as userRepo from "../repositories/userRepo";
import { updateUserById } from "../repositories/userRepo";
import bcrypt from "bcryptjs";

import { connectDB } from "../server/db";

await connectDB();

export const createUserService = async (name, email, password) => {
  return await userRepo.createUser(name, email, password);
};

export const updateUser = async (userId, userData) => {
  try {
    const allowedFields = ["name", "email", "avatar"];
    const updateData = {};

    Object.keys(userData).forEach((key) => {
      if (allowedFields.includes(key) && userData[key] !== undefined) {
        updateData[key] = userData[key];
      }
    });

    if (Object.keys(updateData).length === 0) {
      throw new Error("No valid fields provided for update");
    }

    if (userData.password) {
      updateData.password = await bcrypt.hash(userData.password, 10);
    }

    if (updateData.email) {
      const existingUser = await userRepo.getUserByEmail(updateData.email);

      if (existingUser && existingUser._id.toString() !== userId.toString()) {
        return {
          success: false,
          message: "Email already exists",
        };
      }
    }
    const updatedUser = await updateUserById(userId, updateData);

    if (!updatedUser) {
      return { success: false, message: "User not found" };
    }

    const { password, ...userWithoutPassword } = updatedUser.toObject();

    return {
      success: true,
      user: userWithoutPassword,
      message: "User updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Error updating user",
    };
  }
};

export const updateUserPasswordService = async (userId, newPassword) => {
  try {
    await userRepo.updateUserPassword(userId, newPassword);

    return {
      success: true,
      message: "Password updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Error updating password",
    };
  }
};

export const getUserByEmailService = async (email) => {
  try {
    const user = await userRepo.getUserByEmail(email);

    if (!user) {
      return { success: false, message: "User not found", user: null };
    }

    return { success: true, message: "User fetched successfully", user };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Error fetching user",
      user: null,
    };
  }
};

export const getUserByIdService = async (userId) => {
  try {
    const user = await userRepo.getUserById(userId);

    if (!user) {
      return {
        success: false,
        message: "User not found",
        user: null,
      };
    }

    return {
      success: true,
      message: "User fetched successfully",
      user,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Error fetching user",
      user: null,
    };
  }
};
