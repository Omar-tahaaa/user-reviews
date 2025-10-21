import {
  createReviewService,
  getReviewsService,
} from "@/src/services/reviewService";
import { getProjectIdByNameService } from "@/src/services/projectService";

export default async function handler(req, res) {
  try {
    if (req.method === "POST") {
      return await postHandler(req, res);
    }
    if (req.method === "GET") {
      return await getHandler(req, res);
    }
    return res.status(400).json("Method Not Allowed");
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to connect to DB", error: error.message });
  }
}

async function postHandler(req, res) {
  try {
    const { review, projectName, userId } = req.body;
    const projectId = await getProjectIdByNameService(projectName);

    const created = await createReviewService(review, projectId, userId);
    return res.status(200).json({
      message: "Review created successfully",
      reviewService: created,
    });
  } catch (error) {
    return res
    .status(500)
    .json({ message: "Internal server error", error: error.message });
}
  }

async function getHandler(req, res) {
  try {
    const { projectId } = req.query;

    const reviews = await getReviewsService(projectId || null);
    return res.status(200).json({ reviews });
  } catch (error) {
    return res
    .status(500)
    .json({ message: "Error fetching reviews", error: error.message });
  }
}
