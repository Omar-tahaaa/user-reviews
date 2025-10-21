import userSchema from "../models/userSchema";

export const createUser = async (name, email, password) => {
  return await userSchema.create({ name, email, password });
};

export const updateUserById = async (id, updateData) => {
  try {
    const updatedUser = await userSchema.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      throw new Error("User not found");
    }

    return updatedUser;
  } catch (error) {
    throw error;
  }
};

export const updateUserPassword = async (userId, newPassword) => {
  return await userSchema.findByIdAndUpdate(
    userId,
    { password: newPassword },
    { new: true }
  );
};

export const getUserByEmail = async (email) => {
  if (!email) throw new Error("Email is required");

  // Case-insensitive search
  return await userSchema.findOne({ email }).select("-password");
};

export const getUserById = async (userId) => {
  if (!userId) throw new Error("User ID is required");

  return await userSchema.findById(userId).select("-password");
};
