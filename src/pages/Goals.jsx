import { useState } from "react";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { FaTrash, FaPlus, FaMinus, FaFire } from "react-icons/fa";
import { useDashboard } from "../context/DashboardContext";

const Goals = () => {
  const { goals, setGoals } = useDashboard();

  const [title, setTitle] = useState("");
  const [type, setType] = useState("count");
  const [target, setTarget] = useState("");

  const addGoal = () => {
    if (!title.trim() || !target) return;

    const newGoal = {
  id: Date.now(),
  title,
  type,
  target: Number(target),
  current: 0,
  streak: 0,
  lastUpdated: null,
  completed: false,
  completedAt: null,
};

    setGoals([...goals, newGoal]);

    setTitle("");
    setTarget("");
    setType("count");
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  const updateCountGoal = (id, change) => {
    setGoals(
      goals.map((goal) => {
        if (goal.id !== id) return goal;

        const current = Math.max(
          0,
          Math.min(goal.target, goal.current + change)
        );

        return {
  ...goal,
  current,
  completed: current >= goal.target,
  completedAt:
    current >= goal.target
      ? new Date().toISOString()
      : null,
};
      })
    );
  };

  const markHabitDone = (id) => {
  const today = new Date().toDateString();

  setGoals(
    goals.map((goal) => {
      if (goal.id !== id) return goal;

      // Already marked today
      if (goal.lastUpdated === today) return goal;

      const streak = goal.streak + 1;

      return {
        ...goal,
        streak,
        lastUpdated: today,
        completed: streak >= goal.target,
        completedAt:
          streak >= goal.target
            ? new Date().toISOString()
            : null,
      };
    })
  );
};


  return (
    <div className="space-y-6">

      <h1 className="text-4xl font-bold">
        🎯 Goals
      </h1>

      <Card>

        <div className="grid md:grid-cols-4 gap-4">

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Goal title"
            className="border rounded-lg p-3"
          />

          <select
  value={type}
  onChange={(e) => setType(e.target.value)}
  className="border rounded-lg p-3"
>
  <option value="count">Count Goal</option>
  <option value="habit">Habit Goal</option>
</select>

          <input
            type="number"
            placeholder={type === "count" ? "Target (100)" : "Target Days"}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="border rounded-lg p-3"
          />

          <Button onClick={addGoal}>
            Add Goal
          </Button>

        </div>

      </Card>

            {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-5">

        <Card>
          <h3 className="text-gray-500">Total Goals</h3>
          <p className="text-4xl font-bold mt-3">
            {goals.length}
          </p>
        </Card>

        <Card>
          <h3 className="text-gray-500">Completed</h3>
          <p className="text-4xl font-bold text-green-600 mt-3">
            {
              goals.filter((goal) =>
                goal.type === "count"
                  ? goal.current >= goal.target
                  : goal.streak >= goal.target
              ).length
            }
          </p>
        </Card>

        <Card>
          <h3 className="text-gray-500">Habit Goals</h3>
          <p className="text-4xl font-bold text-orange-500 mt-3">
            {goals.filter((goal) => goal.type === "habit").length}
          </p>
        </Card>

      </div>

      {/* Goals List */}

      <div className="space-y-5">

        {goals.length === 0 && (

          <Card>

            <div className="text-center py-16">

              <div className="text-6xl">
                🎯
              </div>

              <h2 className="text-2xl font-bold mt-4">
                No Goals Yet
              </h2>

              <p className="text-gray-500 mt-2">
                Create your first long-term goal.
              </p>

            </div>

          </Card>

        )}

        {goals.map((goal) => {

          const progress =
            goal.type === "count"
              ? (goal.current / goal.target) * 100
              : (goal.streak / goal.target) * 100;

          return (

            <Card key={goal.id}>

              <div className="flex justify-between items-start">

                <div className="flex-1">

                  <h2 className="text-xl font-bold flex items-center gap-2">
{goal.completed
  ? "🏆"
  : goal.type === "count"
  ? "🎯"
  : "🔥"}

{goal.title}

                  </h2>

                  <p className="text-gray-500 mt-2">

                    {goal.type === "count"

                      ? `${goal.current} / ${goal.target}`

                      : `${goal.streak} / ${goal.target} Days`}

                  </p>

                  <div className="w-full h-3 bg-gray-200 rounded-full mt-4">

                    <div

                      className={`h-3 rounded-full transition-all duration-500 ${
                        goal.type === "count"
                          ? "bg-indigo-600"
                          : "bg-orange-500"
                      }`}

                      style={{

                        width: `${Math.min(progress, 100)}%`,

                      }}

                    />

                  </div>

                  <p className="mt-2 font-semibold">

                    {Math.round(progress)}%

                  </p>
                  {goal.completed && (
  <p className="mt-3 text-green-600 font-semibold">
    🎉 Goal Completed!
  </p>
)}

                </div>

                <div className="flex gap-2 ml-6">

                  {goal.type === "count" ? (

                    <>

                      <button

                        onClick={() =>
                          updateCountGoal(goal.id, -1)
                        }

                        className="bg-gray-200 p-2 rounded-lg hover:bg-gray-300"

                      >

                        <FaMinus />

                      </button>

                      <button
  disabled={goal.completed}
  onClick={() => updateCountGoal(goal.id, 1)}
  className={`p-2 rounded-lg text-white ${
    goal.completed
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-indigo-600 hover:bg-indigo-700"
  }`}
>
  <FaPlus />
</button>

                    </>

                  ) : (

                    <button
  disabled={
    goal.completed ||
    goal.lastUpdated === new Date().toDateString()
  }
  onClick={() => markHabitDone(goal.id)}
  className={`px-4 py-2 rounded-lg text-white flex items-center gap-2 ${
    goal.completed
      ? "bg-green-600"
      : goal.lastUpdated === new Date().toDateString()
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-orange-500 hover:bg-orange-600"
  }`}
>
  <FaFire />

  {goal.completed
    ? "Completed"
    : goal.lastUpdated === new Date().toDateString()
    ? "Done Today"
    : "Today Done"}
</button>

                  )}

                  <button

                    onClick={() => deleteGoal(goal.id)}

                    className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"

                  >

                    <FaTrash />

                  </button>

                </div>

              </div>

            </Card>

          );

        })}

      </div>
      {/* Achievements */}

{goals.some((goal) => goal.completed) && (

  <Card>

    <h2 className="text-2xl font-bold mb-5">
      🏆 Achievements
    </h2>

    <div className="space-y-4">

      {goals
        .filter((goal) => goal.completed)
        .map((goal) => (

          <div
            key={goal.id}
            className="flex items-center justify-between bg-yellow-50 border border-yellow-300 rounded-xl p-4"
          >

            <div>

              <h3 className="font-bold text-lg">
                🏆 {goal.title}
              </h3>

              <p className="text-gray-600">
                Goal Successfully Completed
              </p>

            </div>

            <span className="text-5xl">
              🥇
            </span>

          </div>

      ))}

    </div>

  </Card>

)}
          </div>
  );
};

export default Goals;