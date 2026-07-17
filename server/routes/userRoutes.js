import express from "express";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  getProfile,
  uploadAvatar,
  deleteAccount,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/profile", protect, getProfile);

router.patch(
  "/avatar",
  protect,
  upload.single("avatar"),
  uploadAvatar
);
router.delete("/", protect, deleteAccount);
export default router;