// TaskItem.jsx
// This component represents a single task in our list.
// It receives "props" (data passed from a parent component).

function TaskItem({ task, onToggle, onDelete }) {
  // "task" is an object like: { id: 1, title: "Buy milk", done: false, priority: "high" }
  // "onToggle" is a function to mark the task done/undone
  // "onDelete" is a function to remove the task


  const priorityColors = {
    high: "bg-red-100 text-red-700",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-green-100 text-green-700",
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 mb-3">
      
      {/* Left side: checkbox + title */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          className="w-5 h-5 cursor-pointer accent-blue-500"
        />
        <span className={`text-gray-800 ${task.done ? "line-through text-gray-400" : ""}`}>
          {task.title}
        </span>
      </div>

      {/* Right side: priority badge + delete button */}
      <div className="flex items-center gap-2">
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        <button
          onClick={() => onDelete(task.id)}
          className="text-gray-400 hover:text-red-500 transition-colors text-lg font-bold"
        >
          ×
        </button>
      </div>

    </div>
  );
}

export default TaskItem;
