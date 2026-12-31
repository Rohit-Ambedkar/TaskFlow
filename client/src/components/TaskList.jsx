function TaskList({ tasks, loading, onToggleStatus, onDeleteTask }) {
  if (loading) {
    return <p className="message">Loading tasks...</p>;
  }

  if (!tasks.length) {
    return <p className="message">No tasks found. Add your first task!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
          <div className="task-info">
            <h3 className={task.status === "completed" ? "completed" : ""}>
              {task.title}
            </h3>

            <p>{task.description || "No description"}</p>

            <div className="task-meta">
              <span>Priority: {task.priority}</span>
              <span>Status: {task.status}</span>
              {task.dueDate && (
                <span>
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>

          <div className="task-actions">
            <button
              onClick={() =>
                onToggleStatus(
                  task._id,
                  task.status === "completed" ? "pending" : "completed"
                )
              }
            >
              {task.status === "completed" ? "Mark Pending" : "Complete"}
            </button>

            <button
              className="delete-btn"
              onClick={() => onDeleteTask(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;