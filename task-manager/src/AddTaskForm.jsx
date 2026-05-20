// AddTaskForm.jsx
// A form where the user types a new task and picks a priority.

import { useState } from "react";
// useState is a React "hook" — it lets a component remember data between renders.

function AddTaskForm({ onAdd }) {
  // "onAdd" is a function passed from the parent — we'll call it when the form submits.

  // useState returns two things:
  // 1. The current value  2. A function to update it
  const [title, setTitle] = useState("");           // Tracks what's typed in the input
  const [priority, setPriority] = useState("medium"); // Tracks the selected priority

  function handleSubmit() {
    if (title.trim() === "") return; // Don't add empty tasks

    // Call the parent's onAdd function with our new task data
    onAdd({
      id: Date.now(),  // Quick way to generate a unique ID using the current timestamp
      title: title,
      priority: priority,
      done: false,
    });

    setTitle(""); // Clear the input after adding
  }

  return (
    <div className="flex flex-col gap-3 mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
      
      <input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)} // Update state as user types
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()} // Submit on Enter key
        className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="flex gap-3">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="px-3 py-2 rounded-lg border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>

        <button
          onClick={handleSubmit}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Add Task
        </button>
      </div>

    </div>
  );
}

export default AddTaskForm;
