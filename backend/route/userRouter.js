
import express from "express";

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
router.post("/", validateSchema, addUser);

// Get one user
router.get("/:id", getUser);

// Update user
router.put("/:id", validateSchema, updateUser);

// Delete user
router.delete("/:id", deleteUser);

export default router;
