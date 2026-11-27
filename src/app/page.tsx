
"use client";

import { useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: number;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);

  // READ: Fetch tasks from the API
  async function fetchTasks() {
    const response = await fetch("/api/tasks");
    const data = await response.json();
    setTasks(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  // CREATE: Add a task
  async function addTask(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) return;

    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    if (response.ok) {
      setTitle("");
      fetchTasks();
    }
  }

  // UPDATE: Mark complete or incomplete
  async function toggleTask(task: Task) {
    await fetch(`/api/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        completed: task.completed === 1 ? 0 : 1,
      }),
    });

    fetchTasks();
  }

  // UPDATE: Edit task title
  
async function editTask(task: Task) {
  const newTitle = prompt("Edit your task:", task.title);

  if (!newTitle || !newTitle.trim()) return;

  const response = await fetch(`/api/tasks/${task.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: newTitle.trim(),
    }),
  });

  if (!response.ok) {
    alert("Failed to update task");
    return;
  }

  await fetchTasks();
}


  // DELETE: Remove a task
  async function deleteTask(id: number) {
    const confirmDelete = confirm("Delete this task?");

    if (!confirmDelete) return;

    await fetch(`/api/tasks/${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          Sithma's Task Manager
        </h1>

        <p className="mb-6 text-slate-500">
          Organize my daily activities.
        </p>

        <form onSubmit={addTask} className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Add
          </button>
        </form>

        <h2 className="mb-4 text-lg font-semibold text-slate-700">
          my Tasks ({tasks.length})
        </h2>

        {loading ? (
          <p className="text-slate-500">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="rounded-lg bg-slate-50 p-5 text-center text-slate-500">
            No tasks yet. Add your first task!
          </p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-4"
              >
                <label className="flex min-w-0 flex-1 items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed === 1}
                    onChange={() => toggleTask(task)}
                    className="h-5 w-5"
                  />

                  <span
                    className={
                      task.completed === 1
                        ? "break-words text-slate-400 line-through"
                        : "break-words text-slate-700"
                    }
                  >
                    {task.title}
                  </span>
                </label>

                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => editTask(task)}
                    className="rounded-md bg-amber-100 px-3 py-2 text-sm text-amber-800 hover:bg-amber-200"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-700 hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        
      </div>
    </main>
  );
}
