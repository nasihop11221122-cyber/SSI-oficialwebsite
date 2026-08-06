import express from "express";
import upload from "../middlewares/multer.js";
import {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent,
} from "../controllers/eventController.js";

const router = express.Router();

// upload.any() accepts the "thumbnail" field plus any number of
// dynamic "galleryImage_0", "galleryImage_1"... fields sent from EventForm.jsx
router.post("/", upload.any(), createEvent);
router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.put("/:id", upload.any(), updateEvent);
router.delete("/:id", deleteEvent);

export default router;