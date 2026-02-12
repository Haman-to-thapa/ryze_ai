type Version = {
  versionId: number;
  userMessage: string;
  plan: any;
  code: string;
  explanation: string;
  createdAt: Date;
};

let versions: Version[] = [];
let currentVersionId = 0;

export const saveVersion = (
  userMessage: string,
  plan: any,
  code: string,
  explanation: string
) => {
  currentVersionId++;

  const newVersion: Version = {
    versionId: currentVersionId,
    userMessage,
    plan,
    code,
    explanation,
    createdAt: new Date()
  };

  versions.push(newVersion);

  return newVersion;
};

export const getVersionHistory = () => {
  return versions;
};

export const getVersionById = (id: number) => {
  return versions.find(v => v.versionId === id);
};
