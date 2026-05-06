


import express from "express";
import upload from "../middlewares/multer.js";
import {
    createCourse,
    getCourses,  
    getCourseById,
    updateCourse,
    deleteCourse,
} from "../controllers/courses.controller.js";

const router = express.Router();

// CREATE COURSE
router.post("/createCourse", upload.single("thumbnail"), createCourse);

// GET ALL COURSES
router.get("/getCourses", getCourses);

// GET SINGLE COURSE
router.get("/getCourse/:id", getCourseById);

// UPDATE COURSE
router.put("/updateCourse/:id", upload.single("thumbnail"), updateCourse);

// DELETE COURSE
router.delete("/deleteCourse/:id", deleteCourse);

export default router;