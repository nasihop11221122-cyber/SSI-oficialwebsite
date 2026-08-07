import express from "express";
import {
  createRoleRoadmap,
  getRoleRoadmaps,
  getRoleRoadmapById,
  deleteRoleRoadmap,
  updateRoadmap,
} from "../controllers/RoleroadmapsControllers.js";

const RoleRMP = express.Router();

RoleRMP.post("/Rolebaseroadmaps", createRoleRoadmap);
RoleRMP.get("/Rolebaseroadmaps", getRoleRoadmaps);
RoleRMP.get("/Rolebaseroadmaps/:id", getRoleRoadmapById);   // ← naya route
RoleRMP.post("/deleteRoleRoadmap", deleteRoleRoadmap);
RoleRMP.put("/Rolebaseroadmaps/:id", updateRoadmap);

export default RoleRMP;  