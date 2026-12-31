import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import {
  getTasks,
  createTask,
  deleteTask,
  updateTaskStatus
} from "./services/taskService";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchTasks = async (searchText = "") => {
    try {
      setLoading(true);
      setError("");

      const response = await getTasks(searchText);
      setTasks(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (task) => {
    try {
      setError("");
      await createTask(task);
      await fetchTasks(search);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError("");
      await deleteTask(id);
      await fetchTasks(search);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleToggleStatus = async (id, status) => {
    try {
      setError("");
      await updateTaskStatus(id, status);
      await fetchTasks(search);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleSearch = (value) => {
    setSearch(value);
    fetchTasks(value);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>TaskFlow</h1>
        <p>Organize your work. Complete your goals.</p>
      </header>

      <main>
        <TaskForm onAddTask={handleAddTask} />

        <section className="tasks-section">
          <div className="section-heading">
            <h2>My Tasks</h2>
            <input
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <TaskList
            tasks={tasks}
            loading={loading}
            onToggleStatus={handleToggleStatus}
            onDeleteTask={handleDeleteTask}
          />
        </section>
      </main>
    </div>
  );
}

export default App;