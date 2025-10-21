import * as projectRepo from "../repositories/projectRepo";
import { connectDB } from "../server/db";

await connectDB();

export const getAllProjectsService = async () => {
  return await projectRepo.getAllProjects();
};

export const createProjectService = async (projectName) => {
  return await projectRepo.createProject(projectName);
};

export const getProjectNameByIdService = async (projectId) => {
  return await projectRepo.getProjectNameById(projectId);
};
export const getProjectIdByNameService = async (projectName) => {
  const project = await projectRepo.getProjectIdByName(projectName);
  return project ? project._id : null; // keep ObjectId
};
