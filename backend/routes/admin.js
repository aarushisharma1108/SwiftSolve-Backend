import express from "express";
import { authMiddleware } from "../middleware/authentication.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Access denied" });
  }
  res.json({ msg: `Welcome Admin ${req.user.id}` });
});

export default router;
