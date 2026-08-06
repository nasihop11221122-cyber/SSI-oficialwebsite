import fs from "fs";
import Event from "../models/Event.js";
import cloudinary from "../config/cloudinary.js";

// ── Helpers ──────────────────────────────────────────────────────────────

const getFile = (files, fieldname) => files?.find((f) => f.fieldname === fieldname);

const getFilesByPrefix = (files, prefix) =>
    (files || [])
        .filter((f) => f.fieldname.startsWith(prefix))
        .sort((a, b) => {
            const ai = Number(a.fieldname.split("_")[1]);
            const bi = Number(b.fieldname.split("_")[1]);
            return ai - bi;
        });

const uploadFileToCloudinary = async (file, folder) => {
    const result = await cloudinary.uploader.upload(file.path, { folder });
    // remove the temp file from /tmp/uploads now that it's on Cloudinary
    fs.unlink(file.path, () => {});
    return { url: result.secure_url, public_id: result.public_id };
};

const destroyCloudinaryImage = async (public_id) => {
    if (!public_id) return;
    try {
        await cloudinary.uploader.destroy(public_id);
    } catch (_) {
        // non-critical — ignore cleanup failures
    }
};

// ── Create ───────────────────────────────────────────────────────────────

export const createEvent = async (req, res) => {
    try {
        const { title, description, date, time, location } = req.body;

        if (!title || !description || !date || !time || !location) {
            return res.status(400).json({ message: "All fields are required" });
        }

        let thumbnail = null;
        const thumbnailFile = getFile(req.files, "thumbnail");
        if (thumbnailFile) {
            thumbnail = await uploadFileToCloudinary(thumbnailFile, "events/thumbnails");
        }

        const galleryFiles = getFilesByPrefix(req.files, "galleryImage_");
        const gallery = [];
        for (const file of galleryFiles) {
            const uploaded = await uploadFileToCloudinary(file, "events/gallery");
            gallery.push(uploaded);
        }

        const event = await Event.create({
            title,
            description,
            date,
            time,
            location,
            thumbnail,
            gallery,
        });

        const AllEvents = await Event.find().sort({ createdAt: -1 });

        res.status(201).json({ msg: "Event created successfully", event, AllEvents });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ── Read (all) ───────────────────────────────────────────────────────────

export const getAllEvents = async (req, res) => {
    try {
        const AllEvents = await Event.find().sort({ createdAt: -1 });
        res.status(200).json({ msg: "Events fetched successfully", AllEvents });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ── Read (one) ───────────────────────────────────────────────────────────

export const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: "Event not found" });
        res.status(200).json({ event });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ── Update ───────────────────────────────────────────────────────────────

export const updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, date, time, location, gallery: galleryMetaRaw } = req.body;

        const event = await Event.findById(id);
        if (!event) return res.status(404).json({ message: "Event not found" });

        // Thumbnail — replace if a new file was uploaded
        const thumbnailFile = getFile(req.files, "thumbnail");
        if (thumbnailFile) {
            await destroyCloudinaryImage(event.thumbnail?.public_id);
            event.thumbnail = await uploadFileToCloudinary(thumbnailFile, "events/thumbnails");
        }

        // Gallery — galleryMetaRaw is a JSON array where each entry is either
        // an existing image URL (kept) or "" (a new file was uploaded at that index)
        let galleryMeta = [];
        try {
            galleryMeta = JSON.parse(galleryMetaRaw || "[]");
        } catch (_) {
            galleryMeta = [];
        }

        const newGallery = [];
        for (let i = 0; i < galleryMeta.length; i++) {
            const file = getFile(req.files, `galleryImage_${i}`);
            if (file) {
                const uploaded = await uploadFileToCloudinary(file, "events/gallery");
                newGallery.push(uploaded);
            } else if (galleryMeta[i]) {
                const existing = event.gallery.find((img) => img.url === galleryMeta[i]);
                if (existing) newGallery.push(existing);
            }
        }

        // Clean up any old gallery images that were removed
        const keptPublicIds = new Set(newGallery.map((img) => img.public_id));
        for (const oldImg of event.gallery) {
            if (!keptPublicIds.has(oldImg.public_id)) {
                await destroyCloudinaryImage(oldImg.public_id);
            }
        }

        event.title = title ?? event.title;
        event.description = description ?? event.description;
        event.date = date ?? event.date;
        event.time = time ?? event.time;
        event.location = location ?? event.location;
        event.gallery = newGallery;

        await event.save();

        const AllEvents = await Event.find().sort({ createdAt: -1 });

        res.status(200).json({ msg: "Event updated successfully", event, AllEvents });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ── Delete ───────────────────────────────────────────────────────────────

export const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: "Event not found" });

        await destroyCloudinaryImage(event.thumbnail?.public_id);
        for (const img of event.gallery || []) {
            await destroyCloudinaryImage(img.public_id);
        }

        await event.deleteOne();

        res.status(200).json({ msg: "Event deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};