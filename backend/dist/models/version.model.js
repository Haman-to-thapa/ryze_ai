"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VersionModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const VersionSchema = new mongoose_1.default.Schema({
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
exports.VersionModel = mongoose_1.default.model("Version", VersionSchema);
