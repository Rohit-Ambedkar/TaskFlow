import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

export const getTasks = async (search = "") => {
  const response = await API.get("/tasks", {
    params: search ? { search } : {}
  });
  return response.data;
};

export const createTask = async (task) => {
  const response = await API.post("/tasks", task);
  return response.data;
};

export const updateTask = async (id, task) => {
  const response = await API.put(`/tasks/${id}`, task);
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await API.delete(`/tasks/${id}`);
  return response.data;
};

export const updateTaskStatus = async (id, status) => {
  const response = await API.patch(`/tasks/${id}/status`, {
    status
  });
  return response.data;
};