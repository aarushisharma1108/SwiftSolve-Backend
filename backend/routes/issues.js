import express from "express";
import Issue from "../models/Issue.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { title, description, raisedBy } = req.body;
    if (!title || !description || !raisedBy) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const newIssue = new Issue({ title, description, raisedBy });
    await newIssue.save();

    res.status(201).json({
      msg: "Issue created successfully",
      issue: newIssue,
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ msg: "Server error", error: error.message });
  }
});

router.get("/my-issues/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;

    const issues = await Issue.find({ raisedBy: studentId }).sort({
      createdAt: -1,
    });

    res.json(issues);
  } catch (error) {
    res.status(500).json({ msg: "Server error", error: error.message });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    console.log("Incoming PATCH request:", req.params.id, status);

    if (!status) {
      return res.status(400).json({ msg: "Status field is required" });
    }

    const updatedIssue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedIssue) {
      return res.status(404).json({ msg: "Issue not found" });
    }

    res.json({ msg: "Status updated successfully", issue: updatedIssue });
  } catch (error) {
    console.error("Error updating issue:", error);
    res.status(500).json({
      msg: "Server error updating issue",
      error: error.message,
    });
  }
});

// 💬 POST - Add a comment to an issue
router.post("/:id/comment", async (req, res) => {
  try {
    const { text, author } = req.body;

    if (!text || !author) {
      return res
        .status(400)
        .json({ msg: "Comment text and author are required" });
    }

    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ msg: "Issue not found" });
    }

    const newComment = { text, author };
    issue.comments.push(newComment);
    await issue.save();

    res.status(200).json({ msg: "Comment added successfully", issue });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error: error.message });
  }
});

// PATCH /issues/:id/comment
router.patch("/:id/comment", async (req, res) => {
  try {
    const { id } = req.params;
    const { comment, user } = req.body; // user can be student or admin name

    if (!comment) {
      return res.status(400).json({ msg: "Comment cannot be empty" });
    }

    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ msg: "Issue not found" });
    }

    // Add new comment to issue
    issue.comments = issue.comments || [];
    issue.comments.push({
      text: comment,
      user: user || "Anonymous",
      date: new Date(),
    });

    await issue.save();
    res.json({ msg: "Comment added successfully", issue });
  } catch (err) {
    console.error("Error adding comment:", err);
    res.status(500).json({ msg: "Server error adding comment" });
  }
});

export default router;
