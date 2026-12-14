Project features
Add tasks.

Save tasks in localStorage.

Restore tasks after refreshing.

Change theme.

Delete individual tasks.

Clear all saved data.





import React, { useState, useEffect } from "react";

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch {
      return "light";
    }
  });

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      const parsed = saved ? JSON.parse(saved) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [task, setTask] = useState("");

  // Save theme
  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      console.error(error);
    }
  }, [theme]);

  // Save tasks
  useEffect(() => {
    try {
      localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
      );
    } catch (error) {
      console.error(error);
    }
  }, [tasks]);

  // Add task
  function addTask() {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        title: task
      }
    ]);

    setTask("");
  }

  // Delete task
  function deleteTask(id) {
    setTasks(tasks.filter(item => item.id !== id));
  }

  // Clear all saved data
  function clearData() {
    try {
      localStorage.removeItem("theme");
      localStorage.removeItem("tasks");
    } catch (error) {
      console.error(error);
    }

    setTasks([]);
    setTheme("light");
  }

  return (
    <div className={theme}>
      <h1>Task Manager</h1>

      <button
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Change Theme
      </button>

      <br /><br />

      <input
        value={task}
        onChange={e => setTask(e.target.value)}
        placeholder="Enter your task"
      />

      <button onClick={addTask}>
        Add Task
      </button>

      <ul>
        {tasks.map(item => (
          <li key={item.id}>
            {item.title}

            <button onClick={() => deleteTask(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <button onClick={clearData}>
        Clear All Data
      </button>
    </div>
  );
}

export default App;