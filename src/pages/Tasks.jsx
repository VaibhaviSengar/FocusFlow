import toast from "react-hot-toast";
import { useState } from "react";
import { FaTrash,FaCheckCircle,FaSearch,FaEdit,} from "react-icons/fa";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { useDashboard } from "../context/DashboardContext";

const Tasks = () => {
  const { tasks, setTasks } = useDashboard();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Study");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [sortBy, setSortBy] = useState("Newest");

  const addTask = () => {
    if (!title.trim()) return;

    const newTask = {
  id: Date.now(),
  title,
  priority,
  category,
  completed: false,
  completedAt: null,
  createdAt: new Date().toISOString(),
};

    setTasks([...tasks, newTask]);

    setTitle("");
    setPriority("Medium");
    setCategory("Study");

    toast.success("Task added!");
  };

  const toggleTask = (id) => {
  setTasks(
    tasks.map((task) => {
      if (task.id !== id) return task;

      const completed = !task.completed;

      return {
        ...task,
        completed,
        completedAt: completed
          ? new Date().toISOString()
          : null,
      };
    })
  );
};

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
     toast.success("Task deleted");
  };

  const startEditing = (task) => {
  setEditingId(task.id);
  setEditText(task.title);
};

  const saveTask = () => {
  if (!editText.trim()) return;

  setTasks(
    tasks.map((task) =>
      task.id === editingId
        ? { ...task, title: editText }
        : task
    )
  );

  setEditingId(null);
  setEditText("");
  toast.success("Task updated");
 };

  const filteredTasks = [...tasks]
  .filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  )
  .filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  })
  .sort((a, b) => {
    if (sortBy === "Newest") return b.id - a.id;
    if (sortBy === "Oldest") return a.id - b.id;

    if (sortBy === "Priority") {
      const order = {
        High: 3,
        Medium: 2,
        Low: 1,
      };

      return order[b.priority] - order[a.priority];
    }

    return 0;
  });

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-extrabold text-slate-900">📋 Today's Tasks</h1>

        <div className="text-slate-600 font-medium">
          {tasks.length} Total | {tasks.filter(t => t.completed).length} Completed
        </div>
      </div>

      {/* + Add Today's Task */}

      <Card>

        <div className="grid md:grid-cols-4 gap-4">
          
          <input
            type="text"
            placeholder="Add today's task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border rounded-lg p-3"
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border rounded-lg p-3"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="border rounded-lg p-3"
>
  <option>Study</option>
  <option>Work</option>
  <option>Personal</option>
  <option>Health</option>
</select>

          <Button onClick={addTask}>
            Add Task
          </Button>
        </div>

      </Card>

      <Card>

        <div className="relative">

          <FaSearch className="absolute left-4 top-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search today's tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg p-3 pl-10"
          />

        </div>

      </Card>

<Card>

<div className="flex gap-3 flex-wrap">

<button
onClick={() => setFilter("All")}
className={`px-4 py-2 rounded-lg ${
filter==="All"
? "bg-indigo-600 text-white"
: "bg-gray-200"
}`}
>
All
</button>

<button
onClick={() => setFilter("Pending")}
className={`px-4 py-2 rounded-lg ${
filter==="Pending"
? "bg-yellow-500 text-white"
: "bg-gray-200 text-slate-900"
}`}
>
Pending
</button>

<button
onClick={() => setFilter("Completed")}
className={`px-4 py-2 rounded-lg ${
filter==="Completed"
? "bg-green-600 text-white"
: "bg-gray-200 text-slate-900"
}`}
>
Completed
</button>

</div>

</Card>


<div className="grid md:grid-cols-4 gap-5">

  {/* Today's Tasks */}

  <Card>
    <p className="text-gray-500 text-sm font-medium">
      📋 Today's Tasks
    </p>

    <h2 className="text-4xl font-bold mt-3 text-slate-900">
      {tasks.length}
    </h2>
  </Card>

  {/* Completed */}

  <Card>
    <p className="text-gray-500 text-sm font-medium">
      ✅ Completed
    </p>

    <h2 className="text-4xl font-bold mt-3 text-green-600">
      {tasks.filter(task => task.completed).length}
    </h2>
  </Card>

  {/* Remaining */}

  <Card>
    <p className="text-gray-500 text-sm font-medium">
      ⏳ Remaining
    </p>

    <h2 className="text-4xl font-bold mt-3 text-yellow-500">
      {tasks.filter(task => !task.completed).length}
    </h2>
  </Card>

  {/* Status */}

  <Card>

    <p className="text-gray-500 text-sm font-medium">
      🔥 Today's Status
    </p>

    <h2 className="text-2xl font-bold mt-5">

      {tasks.length === 0
        ? "😴 No Tasks"

        : tasks.every(task => task.completed)
        ? "🎉 All Done!"

        : tasks.filter(task => task.completed).length >= tasks.length / 2
        ? "💪 Almost There!"

        : tasks.filter(task => task.completed).length > 0
        ? "🚀 Keep Going!"

        : "🔥 Let's Start!"}

    </h2>

  </Card>

</div>

<Card>

<div className="flex justify-between items-center">

<h2 className="font-bold text-lg">
Organize Tasks
</h2>
<select
  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
  className="border rounded-lg px-4 py-2"
>
  <option value="Newest">Newest</option>
  <option value="Oldest">Oldest</option>
  <option value="Priority">Priority</option>
</select>
</div>

</Card>

      {/* Task List */}

      <Card>

        <div className="space-y-4">

            {filteredTasks.length === 0 && (

<div className="text-center py-16">

<div className="text-7xl mb-4">
🎉
</div>

<h2 className="text-3xl font-bold">
You're all caught up!
</h2>

<p className="text-gray-500 mt-3">
No pending tasks for today.
Enjoy your day or create a new task.
</p>

<p className="text-gray-500 mt-2">
Create a task to get started.
</p>

</div>

)}

          {filteredTasks.map((task) => (

            <div
              key={task.id}
              className="flex justify-between items-center border rounded-xl p-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >

              <div>

                {editingId === task.id ? (
  <input
    value={editText}
    onChange={(e) => setEditText(e.target.value)}
    onBlur={saveTask}
    onKeyDown={(e) => {
      if (e.key === "Enter") saveTask();
    }}
    autoFocus
    className="border rounded-lg px-2 py-1 w-full"
  />
) : (
  <h3
  className={`font-semibold text-lg ${
    task.completed ? "line-through text-gray-400" : ""
  }`}
>
  {task.completed && "✅ "}
  {task.title}
</h3>
)}

                <div className="flex gap-3 mt-2">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      task.priority === "High"
                        ? "bg-red-100 text-red-600"
                        : task.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {task.priority}
                  </span>
                  <span
  className={`px-3 py-1 rounded-full text-xs font-semibold ${
    task.category === "Study"
      ? "bg-blue-100 text-blue-700"
      : task.category === "Work"
      ? "bg-purple-100 text-purple-700"
      : task.category === "Personal"
      ? "bg-pink-100 text-pink-700"
      : "bg-emerald-100 text-emerald-700"
  }`}
>
  {task.category}
</span>

                </div>

              </div>

              <div className="flex gap-4 text-xl">

                <button
                  onClick={() => toggleTask(task.id)}
                  className={`${
                    task.completed
                      ? "text-green-600"
                      : "text-gray-400 hover:text-green-600"
                  }`}
                >
                  <FaCheckCircle />
                </button>

<button
  onClick={() => startEditing(task)}
  className="text-blue-500 hover:scale-110 transition"
>
  <FaEdit />
</button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500 hover:scale-110 transition"
                >
                  <FaTrash />
                </button>

              </div>

            </div>

          ))}

        </div>

      </Card>

      <Card>

<h2 className="text-xl font-bold mb-4">
Today`s Progress
</h2>

<div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">

<div
className="bg-indigo-600 h-full transition-all duration-700"
style={{
width:`${
tasks.length===0
?0
:tasks.filter(t=>t.completed).length/tasks.length*100
}%`
}}
>

</div>

</div>

<p className="mt-3 text-gray-500">

{tasks.filter(t=>t.completed).length}
/
{tasks.length}
Tasks Completed

</p>

</Card>

    </div>
  );
};

export default Tasks;