import * as reviewRepo from "../repositories/reviewRepo";
import { connectDB } from "../server/db";

await connectDB();

export const createReviewService = async (review, projectId, userId) => {
  return await reviewRepo.createReview(review, projectId, userId);
};

export const getReviewsService = async (projectId = null) => {
  return await reviewRepo.getReviews(projectId);
};

export const getReviewByIdService = async (reviewId) => {
  return await reviewRepo.getReviewById(reviewId);
};

export const updateReviewService = async (reviewId, data) => {
  return await reviewRepo.updateReview(reviewId, data);
};

export const deleteReviewService = async (reviewId) => {
  return await reviewRepo.deleteReview(reviewId);
};

export const getReviewsByUserIdService = async (userId) => {
  return await reviewRepo.getReviewsByUserId(userId);
};

export const countReviewsByUserIdService = async (userId) => {
  return await reviewRepo.countReviewsByUserId(userId);
};