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
 

function cleanPhase(p) {
  return {
    phase: (p.phase || "").trim(),
    title: (p.title || "").trim(),
    duration: (p.duration || "").trim(),
    color: p.color || "",
    bg: p.bg || "",
    border: p.border || "",
    accent: p.accent || "#7c3aed",
    icon: p.icon || "Globe",
    steps: Array.isArray(p.steps)
      ? p.steps.map(function (s) {
          return {
            title: (s.title || "").trim(),
            desc: (s.desc || "").trim(),
            subtopics: Array.isArray(s.subtopics) ? s.subtopics : [],
          };
        })
      : [],
  };
}

function extractRoadmapMeta(phasesArray) {
  let roadmapTitle = "";
  let roadmapDesc = "";
  for (const p of phasesArray) {
    if (!roadmapTitle && p.roadmapTitle) roadmapTitle = p.roadmapTitle;
    if (!roadmapDesc && p.roadmapDesc) roadmapDesc = p.roadmapDesc;
  }
  return { roadmapTitle, roadmapDesc };
} 
 
// ─── PUT /Rolebaseroadmaps/:id ──────────────────────────────────────────────
// Body: array of phase objects (RoadmapUpdate.jsx ka allPhases)
export const updateRoadmap = async function (req, res) {
  try {
    const payload = req.body;

    if (!Array.isArray(payload) || payload.length === 0) {
      return res.status(400).json({ success: false, message: "At least one phase is required" });
    }

   const roadmap = await RoleRoadmap.findById(req.params.id);    // ✅ sahi
    if (!roadmap) {
      return res.status(404).json({ success: false, message: "Roadmap not found" });
    }

    const { roadmapTitle, roadmapDesc } = extractRoadmapMeta(payload);

    roadmap.roadmapTitle = roadmapTitle || roadmap.roadmapTitle;
    roadmap.roadmapDesc = roadmapDesc || roadmap.roadmapDesc;
    roadmap.phases = payload.map(cleanPhase);

    await roadmap.save();

    return res.status(200).json({
      success: true,
      message: "Roadmap updated",
      data: roadmap,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

export const getRoleRoadmapById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid roadmap id." });
    }

    const roadmap = await RoleRoadmap.findById(id);

    if (!roadmap) {
      return res.status(404).json({ success: false, message: "Roadmap not found" });
    }

    return res.status(200).json({ success: true, data: roadmap });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};                 