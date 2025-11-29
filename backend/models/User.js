import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["student", "admin"], default: "student" },

  // NEW FIELDS
  rollNumber: { type: String, default: null },
  adminId: { type: String, default: null },
});

export default mongoose.model("User", userSchema);
