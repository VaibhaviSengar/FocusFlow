import Card from "../components/common/Card";
import { useDashboard } from "../context/DashboardContext";

const Dashboard = () => {

  const {
     completedTasks,
     tasks,
     goals,
     tasksToday,
     tasksThisWeek,
     productivityScore,
  } = useDashboard();
  const pendingTasks = tasks.length - completedTasks;

  const hour = new Date().getHours();

const greeting =
  hour < 12
    ? "Good Morning"
    : hour < 17
    ? "Good Afternoon"
    : "Good Evening";

    const weeklyProgress =
  tasks.length === 0
    ? 0
    : Math.round((tasksThisWeek / tasks.length) * 100);

  return (

    <div className="space-y-6">

      <div>

        <h1 className="text-4xl font-extrabold text-slate-900">
  {greeting} 👋
</h1>

        <p className="text-slate-600 mt-2">
           Let's make today productive.
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <Card>

          <h3 className="text-lg font-semibold">
            ✅ Completed Tasks
          </h3>

          <p className="text-5xl font-bold mt-4">
            {completedTasks}
          </p>

        </Card>

        <Card>
  <h3 className="text-lg font-semibold">
    🎯 Goals
  </h3>

  <p className="text-5xl font-bold mt-4">
    {goals.length}
  </p>
</Card>

        <Card>

          <h3 className="text-lg font-semibold">
            ⭐ Productivity
          </h3>

          <p className="text-5xl font-bold mt-4">
            {productivityScore}%
          </p>

        </Card>

        <Card>
  <h3 className="text-lg font-semibold">
    📋 Pending Tasks
  </h3>

  <p className="text-5xl font-bold mt-4 text-yellow-500">
    {pendingTasks}
  </p>
</Card>

<Card>
  <h3 className="text-lg font-semibold">
    📅 Today's Tasks
  </h3>

  <p className="text-5xl font-bold mt-4 text-blue-600">
    {tasksToday}
  </p>
</Card>

<Card>
  <h3 className="text-lg font-semibold">
    📈 This Week
  </h3>

  <p className="text-5xl font-bold mt-4 text-green-600">
    {tasksThisWeek}
  </p>
</Card>

      </div>

<Card>

  <h2 className="text-2xl font-bold mb-5">
    📅 Today's Summary
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-blue-50 rounded-xl p-4">
      <p className="text-sm text-gray-500">
        Today's Completed
      </p>

      <h3 className="text-3xl font-bold text-blue-600 mt-2">
        {tasksToday}
      </h3>
    </div>

    <div className="bg-yellow-50 rounded-xl p-4">
      <p className="text-sm text-gray-500">
        Pending Tasks
      </p>

      <h3 className="text-3xl font-bold text-yellow-600 mt-2">
        {pendingTasks}
      </h3>
    </div>

    <div className="bg-green-50 rounded-xl p-4">
      <p className="text-sm text-gray-500">
        Goals
      </p>

      <h3 className="text-3xl font-bold text-green-600 mt-2">
        {goals.length}
      </h3>
    </div>

  </div>

  <div className="mt-6 border-t pt-4">

    <p className="text-lg font-medium text-slate-700">

      {tasksToday >= 5
        ? "🔥 Amazing! You're having a super productive day."
        : tasksToday >= 3
        ? "👏 Great work! Keep the momentum going."
        : tasksToday >= 1
        ? "💪 Nice start! Complete a few more tasks today."
        : "🚀 Let's complete your first task today!"}

    </p>

  </div>

</Card>
      <Card>

        <h2 className="text-2xl font-bold mb-4">

          📈 Weekly Progress

        </h2>

        <div className="w-full bg-gray-200 rounded-full h-5">

          <div
            className="bg-blue-600 h-5 rounded-full transition-all"
            style={{ width: `${weeklyProgress}%` }}
          />

        </div>

        <p className="mt-4 text-lg">

          {productivityScore >= 90
            ? "🌟 Outstanding"
            : productivityScore >= 75
            ? "🔥 Excellent"
            : productivityScore >= 60
            ? "👍 Good"
            : productivityScore >= 40
            ? "⚡ Keep Going"
            : "💪 Let's Get Started"}

        </p>

        <p className="mt-4 text-lg font-semibold">
  {weeklyProgress}% Weekly Progress
</p>
      </Card>

    </div>
  );
};

export default Dashboard;