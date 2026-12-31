const Task = require("../models/Task");

// Create Task
const createTask = async (data) => {
  return await Task.create(data);
};

// Get All Tasks with Search
const getAllTasks = async (query) => {
  const filter = {};

  if (query.search) {
    filter.title = {
      $regex: query.search,
      $options: "i"
    };
  }

  if (query.status) {
    filter.status = query.status;
  }

  return await Task.find(filter).sort({ createdAt: -1 });
};

// Get Single Task
const getTaskById = async (id) => {
  return await Task.findById(id);
};

// Update Task
const updateTask = async (id, data) => {
  return await Task.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });
};

// Delete Task
const deleteTask = async (id) => {
  return await Task.findByIdAndDelete(id);
};

// Update Task Status
const updateTaskStatus = async (id, status) => {
  return await Task.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskStatus
};