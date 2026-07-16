import Member from "../models/Member.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";
import upload from "../middlewares/multer.js";
import { deleteFromCloudinary, uploadToCloudinary } from "../services/Cloudinary.services.js";

// =========================
// Create Member
// =========================
export const createMember = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      role,
      skills,
      address,
      experience,
      active,
    } = req.body;

    // Check duplicate email
    const existingMember = await Member.findOne({ email });

    if (existingMember) {
      return res.status(400).json({
        success: false,
        msg: "Member with this email already exists.",
      });
    }

    // Upload image
    let imageData = {
      public_id: "",
      secure_url: "",
    };

    if (req.file) {
      imageData = await uploadToCloudinary(req.file.path, "members");
    }

    // skills can arrive as a single string, comma-separated string,
    // or an actual array (depends on how the frontend sends FormData)
    const parsedSkills = Array.isArray(skills)
      ? skills
      : typeof skills === "string" && skills.length > 0
      ? skills.split(",").map((s) => s.trim())
      : [];

    // FormData sends booleans as strings ("true"/"false")
    const parsedActive = active === true || active === "true";

    // Create member
    const newMember = await Member.create({
      name,
      email,
      phone,
      role,
      skills: parsedSkills,
      address,
      experience,
      active: parsedActive,
      image: imageData,
    });

    return res.status(201).json({
      success: true,
      msg: "Member created successfully.",
      newMember,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

// =========================
// Get All Members
// =========================
export const getMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: members.length,
      members,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

// =========================
// Delete Member
// =========================
export const deleteMember = async (req, res) => {
  try {
    const { id } = req.body;

    const member = await Member.findById(id);

    if (!member) {
      return res.status(404).json({
        success: false,
        msg: "Member not found.",
      });
    }

    // Delete image
    if (member.image?.public_id) {
      await deleteFromCloudinary(member.image.public_id);
    }

    // Delete member
    await Member.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      msg: "Member deleted successfully.",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

// =========================
// Update Member
// =========================
export const updateMember = async (req, res) => {
  try {
    const { id } = req.params;

    const member = await Member.findById(id);

    if (!member) {
      return res.status(404).json({
        success: false,
        msg: "Member not found.",
      });
    }

    // If email is being changed, make sure it's not already taken by someone else
    if (req.body.email && req.body.email !== member.email) {
      const emailTaken = await Member.findOne({
        email: req.body.email,
        _id: { $ne: id },
      });

      if (emailTaken) {
        return res.status(400).json({
          success: false,
          msg: "Another member is already using this email.",
        });
      }
    }

    let imageData = member.image;

    // Upload new image
    if (req.file) {
      if (member.image?.public_id) {
        await deleteFromCloudinary(member.image.public_id);
      }

      imageData = await uploadToCloudinary(req.file.path, "members");
    }

    const { name, email, phone, role, skills, address, experience, active } = req.body;

    const parsedSkills =
      skills === undefined
        ? member.skills
        : Array.isArray(skills)
        ? skills
        : typeof skills === "string" && skills.length > 0
        ? skills.split(",").map((s) => s.trim())
        : [];

    const parsedActive =
      active === undefined ? member.active : active === true || active === "true";

    const updatedMember = await Member.findByIdAndUpdate(
      id,
      {
        name,
        email,
        phone,
        role,
        skills: parsedSkills,
        address,
        experience,
        active: parsedActive,
        image: imageData,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      msg: "Member updated successfully.",
      updatedMember,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};
