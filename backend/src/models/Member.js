import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive", "Permanent"],
      default: "Active",
    },

    skill: {
      type: String,
      enum: [
        "DIT",
        "CIT",
        "Web Design",
        "Web Development",
        "App Development",
        "Graphic Design",
        "Digital Marketing",
        "Office Management",
        "Freelancing",
        "Other",
      ],
      required: true,
    },

    experience: {
      type: String,
      required: true,
      trim: true,
      // Examples:
      // "Fresh"
      // "6 Months"
      // "1 Year"
      // "3 Years"
    },

    image: {
      public_id: {
        type: String,
        default: "",
      },
      secure_url: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
  }
);

const Member = mongoose.model("Member", memberSchema);

export default Member;