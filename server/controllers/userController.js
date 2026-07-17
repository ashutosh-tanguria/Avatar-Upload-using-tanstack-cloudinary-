import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs-extra";

export const getProfile = async (req, res) => {
  res.json(req.user);
};

export const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload an image",
      });
    }

    if (req.user.avatarPublicId) {
      await cloudinary.uploader.destroy(req.user.avatarPublicId);
    }

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "avatars",
    });

    await fs.remove(req.file.path);

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        avatar: result.secure_url,
        avatarPublicId: result.public_id,
      },
      { new: true }
    ).select("-password");

    res.json(user);
  }  catch (error) {
  console.log(error);

  res.status(500).json({
    message: error.message,
    stack: error.stack,
  });
}
};

export const deleteAccount = async (req, res) => {
  try {
    if (req.user.avatarPublicId) {
      await cloudinary.uploader.destroy(req.user.avatarPublicId);
    }

    await User.findByIdAndDelete(req.user._id);

    res.json({
      message: "Account deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};