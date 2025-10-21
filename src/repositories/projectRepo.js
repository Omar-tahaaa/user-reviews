import projectSchema from "../models/projectModel";

export const getAllProjects = async () => {
  return await projectSchema.find({});
};

export const createProject = async (projectName) => {
  return await projectSchema.create({ projectName });
};

export const getProjectNameById = async (projectId) => {
  const project = await projectSchema
    .findById(projectId)
    .select("projectName -_id");
  if (!project) {
    return null;
  }
  return project.projectName;
};

export const getProjectIdByName = async (projectName) => {
  const project = await projectSchema
    .findOne({ projectName })
    .select("_id projectName"); // only return id and name

  if (!project) {
    return null;
  }

  return project._id; 
};
