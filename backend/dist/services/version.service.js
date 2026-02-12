"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getVersionById = exports.getVersionHistory = exports.saveVersion = void 0;
const version_model_1 = require("../models/version.model");
const saveVersion = async (userMessage, plan, code, explanation) => {
    const count = await version_model_1.VersionModel.countDocuments();
    const newVersion = await version_model_1.VersionModel.create({
        versionId: count + 1,
        userMessage,
        plan,
        code,
        explanation
    });
    return newVersion;
};
exports.saveVersion = saveVersion;
const getVersionHistory = async () => {
    return version_model_1.VersionModel.find().sort({ versionId: 1 });
};
exports.getVersionHistory = getVersionHistory;
const getVersionById = async (id) => {
    return version_model_1.VersionModel.findOne({ versionId: id });
};
exports.getVersionById = getVersionById;
