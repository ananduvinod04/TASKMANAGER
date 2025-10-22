import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import TaskItem from "../components/TaskItem.jsx";

export default function Dashboard() {
  const { token, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Fetch all tasks
  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  // Add new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Task title required");
    const res = await axios.post(
      "http://localhost:5000/api/tasks",
      { title, description },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTasks([...tasks, res.data]);
    setTitle(""); setDescription("");
  };

  // Delete task
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTasks(tasks.filter(t => t._id !== id));
  };

  // Toggle completion
  const toggleTask = async (task) => {
    const res = await axios.put(
      `http://localhost:5000/api/tasks/${task._id}`,
      { completed: !task.completed },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTasks(tasks.map(t => (t._id === task._id ? res.data : t)));
  };

  // Edit task
  const editTask = async (id, updates) => {
    const res = await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      updates,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTasks(tasks.map(t => (t._id === id ? res.data : t)));
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">My Tasks</h1>
        <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">
          Logout
        </button>
      </div>

      <form onSubmit={addTask} className="mb-4 flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>

      <div className="border rounded overflow-visible divide-y">
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No tasks yet</p>
        ) : (
          tasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onDelete={deleteTask}
              onToggle={toggleTask}
              onEdit={editTask}
            />
          ))
        )}
      </div>
    </div>
  );
}
