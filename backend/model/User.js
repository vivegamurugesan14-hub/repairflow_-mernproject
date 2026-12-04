
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },

  phone: {
    type: String,
    required: true,
    trim: true
  },

  role: {
    type: String,
    enum: ["admin", "technician", "customer"],
    required: true,
    default: "customer"
  },
  profileImageUrl: {
  type: String,
  default: ""
},

profileImagePublicId: {
  type: String,
  default: ""
}

}, {
  timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;
