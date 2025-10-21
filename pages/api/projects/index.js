import * as projectService from "@/src/services/projectService";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed. Only POST requests are accepted.",
      allowedMethods: ["POST"],
    });
  }

  try {
    return await postHandler(res);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get projects from database",
      error: error.message,
    });
  }
}

async function postHandler(res) {
  const defaultProjectNames = ["Maatix", "Premast App", "Mindverse"];

  for (const projectName of defaultProjectNames) {
    const exists = await projectService.getProjectIdByNameService(projectName);
    if (!exists) {
      await projectService.createProjectService(projectName);
    }
  }

  return res.status(200).json({
    message: "get projects from database successfully",
    projects: defaultProjectNames,
  });
}
