import mongoose from "mongoose";

const project_Schema = new mongoose.Schema(
  {
    projectName: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const projectSchema =
  mongoose.models.Project || mongoose.model("Project", project_Schema);
export default projectSchema;
