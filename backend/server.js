import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import studentRoutes from "./routes/student.js";
import issueRoutes from "./routes/issues.js";

dotenv.config();

const app = express();

// 🧠 move CORS to the very top before anything else
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://swiftsolve-frontend.onrender.com",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/student", studentRoutes);
app.use("/issues", issueRoutes);

const PORT = process.env.PORT || 8080;
// app.get("/", (req, res) => {
//   res.send("🚀 SwiftSolve API is running");
// });
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
