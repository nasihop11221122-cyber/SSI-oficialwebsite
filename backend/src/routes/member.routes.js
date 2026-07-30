import express from "express";
import upload from "../middlewares/multer.js";

import {
  createMember,
  getMembers,
  updateMember,
  deleteMember,
} from "../controllers/member.controller.js";

const router = express.Router();

// Create Member 

router.post(
  "/members",
  upload.single("image"),
  createMember
);

//get member 
router.get("/members", getMembers);


// Delete Member
router.post("/deletemember", deleteMember);


// Update Member 

router.put(
  "/members/:id",
  upload.single("image"),
  updateMember
);

export default router;