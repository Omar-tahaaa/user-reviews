import {
  getReviewByIdService,
  updateReviewService,
  deleteReviewService,
} from "@/src/services/reviewService";
import { getProjectIdByNameService } from "@/src/services/projectService";

export default async function handler(req, res) {
  try {
    const { id: reviewId } = req.query;

    if (!reviewId) {
      return res.status(400).json({
        message: "Review ID is required",
        success: false,
      });
    }

    if (req.method === "DELETE") {
      return await deleteHandler(reviewId, res);
    }

    if (req.method === "GET") {
      return await getHandler(reviewId, res);
    }

    if (req.method === "PUT") {
      return await updateHandler(reviewId, req, res);
    }
    return res.status(405).json({
      message: `Method ${req.method} not allowed`,
      success: false,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false,
    });
  }
}

async function deleteHandler(reviewId, res) {
  try {
    const deletedReview = await deleteReviewService(reviewId);

    if (!deletedReview) {
      return res.status(404).json({
        message: "Review not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Review deleted successfully",
      review: deletedReview,
      success: true,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid review ID format",
        error: error.message,
        success: false,
      });
    }
    return res.status(500).json({
      message: "Failed to delete review",
      error: error.message,
      success: false,
    });
  }
}

async function getHandler(reviewId, res) {
  try {
    const review = await getReviewByIdService(reviewId);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    return res.status(200).json({
      message: "Review fetched successfully",
      review,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch review",
      error: error.message,
      success: false,
    });
  }
}

async function updateHandler(reviewId, req, res) {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "Request body is required for update",
        success: false,
      });
    }

    const { projectName, review, userId } = req.body;
    const projectId = await getProjectIdByNameService(projectName);

    const updatedData = {
      projectId,
      review,
      userId,
    };

    const updatedReview = await updateReviewService(reviewId, updatedData);

    if (!updatedReview) {
      return res.status(404).json({
        message: "Review not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Review updated successfully",
      review: updatedReview,
      success: true,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Invalid data provided",
        error: error.message,
        success: false,
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid review ID format",
        error: error.message,
        success: false,
      });
    }
    return res.status(500).json({
      message: "Failed to update review",
      error: error.message,
      success: false,
    });
  }
}
