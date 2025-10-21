import ReviewSchema from "../models/reviewSchema";

export const createReview = async (review, projectId, userId) => {
  return await ReviewSchema.create({ review, projectId, userId });
};

export const getReviews = async (projectId) => {
  const query = projectId ? { project: projectId } : {};

  return await ReviewSchema.find(query)
    .sort({ createdAt: -1 })
    .populate("userId", "name email")
    .populate("projectId", "projectName");
};

export const getReviewsByUserId = async (userId) => {
  return await ReviewSchema.find({ userId })
    .sort({ createdAt: -1 })
    .populate("userId", "name email")
    .populate("projectId", "projectName");
};

export const countReviewsByUserId = async (userId) => {
  return await ReviewSchema.countDocuments({ userId });
};

export const getReviewById = async (reviewId) => {
  const review = await ReviewSchema.findById(reviewId).populate(
    "user",
    "name email"
  );
  return review;
};

export const updateReview = async (reviewId, data) => {

  // Convert userId to user field for the schema
  const updateData = {
    ...data,
    user: data.userId || data.user,
  };

  // Remove userId from the update data since we're using user
  delete updateData.userId;

  const updatedReview = await ReviewSchema.findByIdAndUpdate(
    reviewId,
    updateData,
    { new: true }
  );
  return updatedReview;
};

export const deleteReview = async (reviewId) => {

  try {
    const existingReview = await ReviewSchema.findById(reviewId);

    if (!existingReview) {
      return null;
    }

    const deletedReview = await ReviewSchema.findByIdAndDelete(reviewId);

    return deletedReview;
  } catch (error) {
    throw error;
  }
};

