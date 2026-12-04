
import express from "express";
import upload from "../middleware/upload.js";

import {
  getUsers,
  addUser,
  getUser,
  updateUser,
  deleteUser
} from "../controller/userController.js";

import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

// Get all users
router.get("/", getUsers);

// Add user

// Get one user
router.get("/:id", getUser);

// Update user
router.put("/:id", validateSchema, updateUser);

// Delete user
router.delete("/:id", deleteUser);

router.post(
  "/",
  upload.single("attachment"),
  (req, res, next) => {
    console.log("BODY AFTER MULTER:", req.body);
    console.log("FILE AFTER MULTER:", req.file);
    next();
  },
  validateSchema,
  addUser
);


export default router;
