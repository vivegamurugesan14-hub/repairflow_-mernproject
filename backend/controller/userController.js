
import User from "../model/User.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

// GET ALL USERS
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      data: users
    });

  } catch (error) {
    next(error);
  }
};

// CREATE USER
 /* try {
    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      message: "User added successfully",
      data: user
    });

  } catch (error) {
    next(error);
  }*/
 export const addUser = async (req, res, next) => {
  try {
    let profileImageUrl = "";
    let profileImagePublicId = "";

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      profileImageUrl = result.secure_url;
      profileImagePublicId = result.public_id;
    }

    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      role: req.body.role,
      profileImageUrl,
      profileImagePublicId
    });

    res.status(201).json({
      success: true,
      message: "User added successfully",
      data: user
    });

  } catch (error) {
    next(error);
  }
};



// GET SINGLE USER
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });

  } catch (error) {
    next(error);
  }
};

// UPDATE USER
export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user
    });

  } catch (error) {
    next(error);
  }
};

// DELETE USER
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    next(error);
  }
};
