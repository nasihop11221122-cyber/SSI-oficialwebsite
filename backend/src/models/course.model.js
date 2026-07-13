import mongoose from "mongoose";

// Reusable image schema
const imageSchema = new mongoose.Schema(
    {
        url: { type: String, required: true },
        publicId: { type: String, required: true },
    },
    { _id: true }
);

// What you learn
const whatYouLearnSchema = new mongoose.Schema(
    {
        title: { type: String, trim: true },
        caption: { type: String, trim: true },
    },
    { _id: true }
);

// Curriculum
const curriculumSchema = new mongoose.Schema(
    {
        title: { type: String, trim: true },
        tags: [{ type: String, trim: true }],
    },
    { _id: true }
);

// =======================
// Classes Schema (NEW)
// =======================
const classSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        startTime: {
            type: String,
            required: true,
            trim: true,
        },

        endTime: {
            type: String,
            required: true,
            trim: true,
        },

        status: {
            type: String,
            enum: ["active", "coming_soon"],
            default: "active",
        },
    },
    { _id: true }
);

const courseSchema = new mongoose.Schema(
    {
        slug: {
            type: String,
            lowercase: true,
            trim: true,
        },

        category: {
            type: String,
            trim: true,
        },

        featured: {
            type: Boolean,
            default: false,
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        subtitle: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
            trim: true,
        },

        // Thumbnail
        thumbnail: {
            type: imageSchema,
            required: false,
        },

        // Multiple Images
        images: [imageSchema],

        level: {
            type: String,
            enum: ["Beginner", "Intermediate", "Advanced"],
        },

        duration: {
            type: String,
            trim: true,
        },

        students: {
            type: Number,
            default: 0,
        },

        about: {
            type: String,
            trim: true,
        },

        // What You Learn
        whatYouLearn: [whatYouLearnSchema],

        // Curriculum
        curriculum: [curriculumSchema],

        // =======================
        // Classes (NEW)
        // =======================
        classes: [classSchema],

        whyEnroll: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("Course", courseSchema);