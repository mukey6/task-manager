// App.jsx
// The root component. Holds all the state and connects the child components.

import { useState , useEffect} from "react";
import TaskItem from "./TaskItem";
import AddTaskForm from "./AddTaskForm";

// Some starter tasks so the app isn't empty on first load
const initialTasks = [
  { id: 1, title: "Review React docs", priority: "high", done: false },
  { id: 2, title: "Set up VS Code extensions", priority: "medium", done: true },
  { id: 3, title: "Build this project", priority: "high", done: false },
];

function App() {
  const [tasks, setTasks] = useState(()=>{
    const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : initialTasks;

  });
  const [filter, setFilter] = useState("all"); // "all" | "active" | "done"
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  // Add a new task to the list
  function handleAdd(newTask) {
    setTasks([...tasks, newTask]);
// Object.entries(newTask).forEach(([key, value]) => {
//   console.log(`${key}: ${value}`); // logging details of what is being added
// });    // "...tasks" is the spread operator — it "unpacks" the existing array,

    // then we add newTask at the end. We always create a NEW array in React,
    // never mutate the existing one.
  }

  // Toggle a task's done status
  function handleToggle(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
      // Go through each task. If it matches the ID, flip its done value.
      // Otherwise, return it unchanged.
    ));
  }

  // Delete a task 
  function handleDelete(id) {
    setTasks(tasks.filter(task => task.id !== id));
    // Keep only tasks whose ID does NOT match the one we're deleting
  }

  // Filter tasks based on the active filter tab
  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true; // "all" — return everything
  });

  const doneCount = tasks.filter(t => t.done).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">My Tasks</h1>
          <p className="text-gray-500 mt-1">
            {doneCount} of {tasks.length} completed
          </p>
        </div>

        {/* Add Task Form */}
        <AddTaskForm onAdd={handleAdd} />

        {/* Filter Tabs */}
        <div className="flex gap-1 mb-4 bg-white p-1 rounded-lg shadow-sm border border-gray-100">
          {["all", "active", "done"].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`flex-1 py-1.5 rounded-md text-sm font-medium capitalize transition-colors
                ${filter === tab
                  ? "bg-blue-500 text-white shadow"
                  : "text-gray-500 hover:text-gray-700"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Task List */}
        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-400 py-10">No tasks here. 🎉</p>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
            
              key={task.id}        // React needs a unique key when rendering lists
              task={task}          // Pass the task data as a prop
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))
        )}

      </div>
    </div>
  );
}

export default App;
