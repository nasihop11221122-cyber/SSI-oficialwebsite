import express from "express";
import {
  createRoleRoadmap,
  getRoleRoadmaps,
  deleteRoleRoadmap,
} from "../controllers/RoleroadmapsControllers.js";

const RoleRMP = express.Router();

RoleRMP.post("/Rolebaseroadmaps", createRoleRoadmap);
RoleRMP.get("/Rolebaseroadmaps", getRoleRoadmaps);
RoleRMP.post("/deleteRoleRoadmap", deleteRoleRoadmap);

export default RoleRMP;