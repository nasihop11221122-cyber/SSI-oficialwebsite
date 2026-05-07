import Course from "../models/course.model.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// Helper: upload to cloudinary and clean up temp file
const uploadToCloudinary = async (filePath) => {
  const result = await cloudinary.uploader.upload(filePath, {
    folder: "courses",
  });
  fs.unlinkSync(filePath);
  return { url: result.secure_url, publicId: result.public_id };
};

// Helper: delete image from cloudinary
const deleteFromCloudinary = async (publicId) => {
  if (publicId) {
    await cloudinary.uploader.destroy(publicId);
  }
};

// CREATE
export const createCourse = async (req, res) => {
  try {
    const data = req.body;

    // Parse JSON string fields if sent as FormData
    if (typeof data.whatYouLearn === "string") {
      data.whatYouLearn = JSON.parse(data.whatYouLearn);
    }
    if (typeof data.curriculum === "string") {
      data.curriculum = JSON.parse(data.curriculum);
    }

    let thumbnail = undefined;
    if (req.file) {
      thumbnail = await uploadToCloudinary(req.file.path);
    }

    const course = await Course.create({
      ...data,
      ...(thumbnail && { thumbnail }),
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course,
    });
  } catch (err) {
    // Clean up temp file if upload failed mid-way
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// GET ALL
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching courses",
    });
  }
};

// GET ONE
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching course",
    });
  }
};

// UPDATE
export const updateCourse = async (req, res) => {
  try {
    const data = req.body;

    // Parse JSON string fields if sent as FormData
    if (typeof data.whatYouLearn === "string") {
      data.whatYouLearn = JSON.parse(data.whatYouLearn);
    }
    if (typeof data.curriculum === "string") {
      data.curriculum = JSON.parse(data.curriculum);
    }

    if (req.file) {
      // Delete old thumbnail from Cloudinary before uploading new one
      const existing = await Course.findById(req.params.id).select("thumbnail");
      if (existing?.thumbnail?.publicId) {
        await deleteFromCloudinary(existing.thumbnail.publicId);
      }

      data.thumbnail = await uploadToCloudinary(req.file.path);
    }

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: course,
    });
  } catch (err) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// DELETE
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Delete thumbnail from Cloudinary
    if (course.thumbnail?.publicId) {
      await deleteFromCloudinary(course.thumbnail.publicId);
    }

    // Delete any extra images from Cloudinary
    if (course.images?.length > 0) {
      await Promise.all(
        course.images.map((img) => deleteFromCloudinary(img.publicId))
      );
    }

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};