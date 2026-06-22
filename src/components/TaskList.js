import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskCard from "./TaskCard";

const TaskList = () => {
  const { tasks, loading } = useContext(TaskContext);

  if (loading) {
    return <p className="loading">Loading tasks...</p>;
  }

  if (tasks.length === 0) {
    return <p className="empty">No tasks yet. Add one above!</p>;
  }

  const pending   = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);

  return (
    <div className="task-list">
      {pending.length > 0 && (
        <>
          <h3 className="list-label">Pending ({pending.length})</h3>
          {pending.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </>
      )}
      {completed.length > 0 && (
        <>
          <h3 className="list-label done-label">Completed ({completed.length})</h3>
          {completed.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </>
      )}
    </div>
  );
};

export default TaskList;
