import mongoose from "mongoose";
import RoleRoadmap from "../models/RoleRoadmap.js";

export const createRoleRoadmap = async (req, res) => {
  try {
    let allPhases = req.body;
    let roadmapTitle = allPhases[0].roadmapTitle;
    let roadmapDesc = allPhases[0].roadmapDesc;

    let newRoadmap = await RoleRoadmap.create({
      roadmapTitle: roadmapTitle,
      roadmapDesc: roadmapDesc,
      phases: allPhases,
    });

    return res.status(201).json({ success: true, data: newRoadmap });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getRoleRoadmaps = async (req, res) => {
  try {
    const data = await RoleRoadmap.find();
    return res.json({ RoleRoadMap: data, success: true });
  } catch (error) {
    return res.status(500).json({ message: error.message, success: false });
  }
};

export const deleteRoleRoadmap = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "Roadmap id is required." });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid roadmap id." });
    }

    const deleted = await RoleRoadmap.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Roadmap not found or already deleted." });
    }

    return res.status(200).json({ success: true, msg: "Roadmap deleted successfully", data: deleted });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}; 