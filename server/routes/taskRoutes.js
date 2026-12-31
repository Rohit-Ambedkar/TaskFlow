const express = require("express");
const router = express.Router();

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskStatus
} = require("../controllers/taskController");

// Create Task
router.post("/", createTask);

// Get All Tasks / Search Tasks
router.get("/", getAllTasks);

// Get Single Task
router.get("/:id", getTaskById);

// Update Task
router.put("/:id", updateTask);

// Update Status
router.patch("/:id/status", updateTaskStatus);

// Delete Task
router.delete("/:id", deleteTask);

module.exports = router;