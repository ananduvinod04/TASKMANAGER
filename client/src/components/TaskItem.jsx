import { useState } from "react";

export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || "");

  const handleSave = () => {
    if (!editTitle.trim()) return alert("Title cannot be empty");
    onEdit(task._id, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  const formattedDate = new Date(task.createdAt).toLocaleString();

  return (
    <div className="flex justify-between items-start p-3 border-b bg-white hover:bg-gray-50 transition">
      {/* --- Left Section --- */}
      <div className="flex-1 mr-4">
        {isEditing ? (
          <>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full p-1 mb-2 border rounded"
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              rows="2"
              className="w-full p-1 mb-2 border rounded"
            ></textarea>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-2 py-1 rounded"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-400 text-white px-2 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h3
              className={`font-semibold ${
                task.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-600">{task.description}</p>
            )}
            <p className="text-xs text-gray-400 mt-1">🕒 {formattedDate}</p>
          </>
        )}
      </div>

      {/* --- Right Section (Buttons) --- */}
      {!isEditing && (
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onToggle(task)}
            className={`px-2 py-1 rounded text-white ${
              task.completed ? "bg-yellow-500" : "bg-green-500"
            }`}
          >
            {task.completed ? "Undo" : "Done"}
          </button>

          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-500 text-white px-2 py-1 rounded"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(task._id)}
            className="bg-red-500 text-white px-2 py-1 rounded"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
