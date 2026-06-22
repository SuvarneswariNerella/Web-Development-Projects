import React from "react";
import TaskProvider from "./context/TaskContext";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

const App = () => {
  return (
    <TaskProvider>
      <div className="app-wrapper">
        <div className="app-container">
          <header className="app-header">
            <h1>Task Manager</h1>
            <p className="subtitle">Stay organised. Get things done.</p>
          </header>
          <AddTaskForm />
          <TaskList />
        </div>
      </div>
    </TaskProvider>
  );
};

export default App;
