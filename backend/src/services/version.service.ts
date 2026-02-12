import { VersionModel } from "../models/version.model";

export const saveVersion = async (
  userMessage: string,
  plan: any,
  code: string,
  explanation: string
) => {

  const count = await VersionModel.countDocuments();

  const newVersion = await VersionModel.create({
    versionId: count + 1,
    userMessage,
    plan,
    code,
    explanation
  });

  return newVersion;
};

export const getVersionHistory = async () => {
  return VersionModel.find().sort({ versionId: 1 });
};

export const getVersionById = async (id: number) => {
  return VersionModel.findOne({ versionId: id });
};
