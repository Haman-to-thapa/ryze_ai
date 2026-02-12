import mongoose from "mongoose";

const VersionSchema = new mongoose.Schema({
  versionId: Number,
  userMessage: String,
  plan: Object,
  code: String,
  explanation: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const VersionModel = mongoose.model("Version", VersionSchema);
