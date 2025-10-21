import mongoose from "mongoose";

const review_schema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    review: {
      type: String,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // date: {
    //   type: String,
    //   default: () => new Date().toLocaleDateString('en-GB')
    // }

  },
  {
    timestamps: true,
  }
);

const ReviewSchema = mongoose.models.Review || mongoose.model("Review", review_schema);
export default ReviewSchema;
