import {
    createCourse,
    getCourses,
    getCourseBySlug,
     getCourseById,
    updateCourse,
    deleteCourse,
    getCourseImages,
    uploadCourseImages,
    deleteCourseImage,
    getCourseCurriculum,
    createCourseCurriculum,
    updateCourseCurriculum,
    deleteCourseCurriculum,
    getCourseWhatYouLearn,
    createCourseWhatYouLearn,
    updateCourseWhatYouLearn,
    deleteCourseWhatYouLearn,
    getCourseClasses,
    createCourseClass,
    updateCourseClass,
    deleteCourseClass,
    getAllClasses,
} from "../controllers/courses.controller.js";
import express from "express";
import upload from "../middlewares/multer.js";


const router = express.Router();

// CREATE COURSE
router.post(
    '/createCourse',
    upload.fields([
        { name: 'thumbnail', maxCount: 1 },
        { name: 'images',    maxCount: 10 },
    ]),
    createCourse
);

// GET ALL COURSES
router.get("/getCourses", getCourses);

//GET SINGLE COURSE BY SLUG
router.get("/getCourse/:slug", getCourseBySlug);
// GET SINGLE COURSE BY ID  👈 ye naya route add karo
router.get("/getCourseById/:id", getCourseById);

// UPDATE COURSE
router.put("/updateCourse/:id", upload.single("thumbnail"), updateCourse);

// DELETE COURSE
router.delete("/deleteCourse/:id", deleteCourse);


router.get("/courses/:courseId/images", getCourseImages);
router.post("/courses/images", upload.array("images", 10), uploadCourseImages);
router.delete("/courses/images", deleteCourseImage);


router.get("/courses/:courseId/curriculum", getCourseCurriculum);
router.post("/courses/curriculum", createCourseCurriculum);
router.put("/courses/curriculum/:curriculumId", updateCourseCurriculum);
router.delete("/courses/curriculum/:curriculumId", deleteCourseCurriculum);


router.get("/courses/:courseId/what-you-learn", getCourseWhatYouLearn);
router.post("/courses/what-you-learn", createCourseWhatYouLearn);
router.put("/courses/what-you-learn/:itemId", updateCourseWhatYouLearn);
router.delete("/courses/what-you-learn/:itemId", deleteCourseWhatYouLearn);


router.get("/courses/:courseId/classes", getCourseClasses);
router.post("/courses/classes", createCourseClass);
router.put("/courses/classes/:classId", updateCourseClass);
router.delete("/courses/classes/:classId", deleteCourseClass);
// route
router.get("/classes", getAllClasses);


export default router;