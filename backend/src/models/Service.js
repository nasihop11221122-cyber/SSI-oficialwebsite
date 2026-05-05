import mongoose from "mongoose";

const ServiceSchema = new mongoose.Schema({
    title: {
        type: String,
    },

    desc: {
        type: String,
        required: true
    },

    tags: [
        {
            type: String,
        }
    ],

    image:
    {
        type: String
    },

},
    { timestamps: true }
);

const Service = mongoose.model("Service", ServiceSchema);

export default Service;