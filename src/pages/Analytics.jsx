import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import Card from "../components/common/Card";
import { useDashboard } from "../context/DashboardContext";

const Analytics = () => {
  const { tasks, goals, productivityScore } = useDashboard();

  const completedTasks = tasks.filter((task) => task.completed);
  const pendingTasks = tasks.length - completedTasks.length;

  // Weekly Activity
  const weeklyData = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const day = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    const count = completedTasks.filter((task) => {
      if (!task.completedAt) return false;

      return (
        new Date(task.completedAt).toDateString() ===
        date.toDateString()
      );
    }).length;

    weeklyData.push({
      day,
      tasks: count,
    });
  }

  // Category Count
  const categoryData = {
    Study: 0,
    Work: 0,
    Personal: 0,
    Health: 0,
  };

  tasks.forEach((task) => {
    if (categoryData[task.category] !== undefined) {
      categoryData[task.category]++;
    }
  });

  return (
    <div className="space-y-6">

      <h1 className="text-4xl font-bold">
        📊 Analytics
      </h1>

      {/* Stats Cards */}

      <div className="grid md:grid-cols-4 gap-5">

        <Card>
          <h3 className="text-gray-500">Total Tasks</h3>
          <p className="text-4xl font-bold mt-3">
            {tasks.length}
          </p>
        </Card>

        <Card>
          <h3 className="text-gray-500">Completed</h3>
          <p className="text-4xl font-bold text-green-600 mt-3">
            {completedTasks.length}
          </p>
        </Card>

        <Card>
          <h3 className="text-gray-500">Pending</h3>
          <p className="text-4xl font-bold text-yellow-500 mt-3">
            {pendingTasks}
          </p>
        </Card>

        <Card>
          <h3 className="text-gray-500">Goals</h3>
          <p className="text-4xl font-bold text-indigo-600 mt-3">
            {goals.length}
          </p>
        </Card>

      </div>

      {/* Weekly Chart */}

      <Card>

        <h2 className="text-2xl font-bold mb-5">
          📈 Weekly Activity
        </h2>

        <ResponsiveContainer width="100%" height={300}>

          <LineChart data={weeklyData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="tasks"
              stroke="#4f46e5"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </Card>

      {/* Category */}

      <Card>

        <h2 className="text-2xl font-bold mb-5">
          📚 Tasks by Category
        </h2>

        <div className="space-y-4">

          {Object.entries(categoryData).map(([name, count]) => (

            <div key={name}>

              <div className="flex justify-between">

                <span>{name}</span>

                <span>{count}</span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">

                <div
                  className="bg-indigo-600 h-3 rounded-full"
                  style={{
                    width: `${
                      tasks.length === 0
                        ? 0
                        : (count / tasks.length) * 100
                    }%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </Card>

      {/* Productivity */}

      <Card>

        <h2 className="text-2xl font-bold mb-5">
          ⭐ Productivity Score
        </h2>

        <div className="w-full bg-gray-200 rounded-full h-5">

          <div
            className="bg-indigo-600 h-5 rounded-full"
            style={{
              width: `${productivityScore}%`,
            }}
          />

        </div>

        <p className="mt-4 text-lg font-bold">
          {productivityScore}%
        </p>

      </Card>

    </div>
  );
};

export default Analytics;