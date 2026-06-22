import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskCard = ({ task }) => {
  const { toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <span
        className="task-title"
        onClick={() => toggleTask(task.id)}
        title="Click to toggle complete"
      >
        {task.title}
      </span>
      <div className="task-actions">
        <button
          className="toggle-btn"
          onClick={() => toggleTask(task.id)}
          title={task.completed ? "Mark incomplete" : "Mark complete"}
        >
          {task.completed ? "↩ Undo" : "✔ Done"}
        </button>
        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
          title="Delete task"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
