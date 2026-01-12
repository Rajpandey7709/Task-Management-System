import { useState } from "react";
import { Plus, Trash2, Check } from "lucide-react";

interface Task {
  id: number;
  title: string;
  category: string;
  completed: boolean;
}

const categories = ["General", "Design", "Marketing", "Dev"];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("General");

  const addTask = () => {
    if (!input.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: input,
        category,
        completed: false,
      },
    ]);
    setInput("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen py-12 px-4 selection:bg-indigo-100 selection:text-indigo-700">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <header className="mb-12 relative text-center">
          <h1 className="text-4xl font-extrabold text-slate-800">
            Task Manager
          </h1>
        </header>

        {/* Input Section */}
        <div className="glass-card p-6 rounded-3xl mb-10 flex flex-col gap-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="What's your next masterpiece?"
              className="flex-1 bg-slate-50/50 rounded-2xl py-4 px-5 outline-none focus:ring-2 focus:ring-indigo-500/20"
            />

            <button
              onClick={addTask}
              className="btn-gradient p-4 rounded-2xl flex items-center justify-center"
            >
              <Plus size={24} />
            </button>
          </div>

          {/* Category Selector */}
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  category === cat
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="glass-card p-12 rounded-3xl text-center text-slate-400">
              No tasks yet 🚀
            </div>
          ) : (
            tasks.map(task => (
              <div
                key={task.id}
                className={`glass-card p-5 rounded-3xl flex items-center justify-between group ${
                  task.completed ? "opacity-60" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                      task.completed
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-slate-300"
                    }`}
                  >
                    <Check size={14} />
                  </button>

                  <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
                      {task.category}
                    </span>
                    <span
                      className={`text-lg font-semibold ${
                        task.completed
                          ? "line-through text-slate-400"
                          : "text-slate-800"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
