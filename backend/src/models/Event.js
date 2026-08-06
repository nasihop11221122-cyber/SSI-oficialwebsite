import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
    {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
    },
    { _id: false }
);

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        date: {
            type: String, // stored as "YYYY-MM-DD" from the date input
            required: true,
        },
        time: {
            type: String, // stored as "HH:mm" from the time input
            required: true,
        },
        location: {
            type: String,
            required: true,
            trim: true,
        },
        thumbnail: {
            type: imageSchema,
            default: null,
        },
        gallery: {
            type: [imageSchema],
            default: [],
        },
    },
    { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;