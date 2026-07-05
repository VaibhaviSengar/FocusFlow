import { useState, useEffect } from "react";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { useDashboard } from "../context/DashboardContext";
import toast from "react-hot-toast";

const Settings = () => {
  const {
    setTasks,
    setNotes,
    setGoals,
    setFocusSessions,
  } = useDashboard();

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("settings");

    return saved
      ? JSON.parse(saved)
      : {
          focusMinutes: 25,
          breakMinutes: 5,
          showProductivity: true,
          showWeekly: true,
          showGoals: true,
        };
  });

  useEffect(() => {
    localStorage.setItem(
      "settings",
      JSON.stringify(settings)
    );
  }, [settings]);

  const handleChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearTasks = () => {
    if (!window.confirm("Delete all tasks?")) return;

    setTasks([]);
    localStorage.removeItem("tasks");

    toast.success("Tasks cleared");
  };

  const clearNotes = () => {
    if (!window.confirm("Delete all notes?")) return;

    setNotes([]);
    localStorage.removeItem("notes");

    toast.success("Notes cleared");
  };

  const clearGoals = () => {
    if (!window.confirm("Delete all goals?")) return;

    setGoals([]);
    localStorage.removeItem("goals");

    toast.success("Goals cleared");
  };

  const resetDashboard = () => {
    if (!window.confirm("Reset everything?")) return;

    setTasks([]);
    setNotes([]);
    setGoals([]);
    setFocusSessions(0);

    localStorage.clear();

    toast.success("Dashboard reset");
  };

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-4xl font-extrabold">
          ⚙️ Settings
        </h1>

        <p className="text-gray-500 mt-2">
          Customize your dashboard.
        </p>

      </div>

      {/* Pomodoro */}

      <Card>

  <h2 className="text-xl font-bold mb-5">
    🍅 Pomodoro Settings
  </h2>

  <div className="grid md:grid-cols-2 gap-4">

    <input
      type="number"
      value={settings.focusMinutes}
      onChange={(e) =>
        handleChange("focusMinutes", Number(e.target.value))
      }
      className="border rounded-xl p-3"
      placeholder="Focus Minutes"
    />

    <input
      type="number"
      value={settings.breakMinutes}
      onChange={(e) =>
        handleChange("breakMinutes", Number(e.target.value))
      }
      className="border rounded-xl p-3"
      placeholder="Break Minutes"
    />

  </div>

  <Button
    className="mt-5"
    onClick={() => {
      localStorage.setItem(
        "settings",
        JSON.stringify(settings)
      );

      toast.success("Pomodoro settings saved!");
    }}
  >
    Save
  </Button>

</Card>
            {/* Dashboard Preferences */}

      <Card>

        <h2 className="text-xl font-bold mb-5">
          📊 Dashboard Preferences
        </h2>

        <div className="space-y-4">

          <label className="flex items-center justify-between">

            <span>Show Productivity Score</span>

            <input
              type="checkbox"
              checked={settings.showProductivity}
              onChange={(e) =>
                handleChange(
                  "showProductivity",
                  e.target.checked
                )
              }
            />

          </label>

          <label className="flex items-center justify-between">

            <span>Show Weekly Progress</span>

            <input
              type="checkbox"
              checked={settings.showWeekly}
              onChange={(e) =>
                handleChange(
                  "showWeekly",
                  e.target.checked
                )
              }
            />

          </label>

          <label className="flex items-center justify-between">

            <span>Show Goals Card</span>

            <input
              type="checkbox"
              checked={settings.showGoals}
              onChange={(e) =>
                handleChange(
                  "showGoals",
                  e.target.checked
                )
              }
            />

          </label>

        </div>

      </Card>

      {/* Danger Zone */}

      <Card>

        <h2 className="text-xl font-bold text-red-600 mb-5">
          🚨 Danger Zone
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <Button onClick={clearTasks}>
            Clear Tasks
          </Button>

          <Button onClick={clearNotes}>
            Clear Notes
          </Button>

          <Button onClick={clearGoals}>
            Clear Goals
          </Button>

          <Button
            onClick={resetDashboard}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Reset Dashboard
          </Button>

        </div>

      </Card>

      {/* About */}

      <Card>

        <h2 className="text-xl font-bold mb-4">
          ℹ️ About
        </h2>

        <div className="space-y-2 text-gray-600">

          <p>
            <strong>Aura Dashboard</strong>
          </p>

          <p>Version 1.0</p>

          <p>Built using React + Vite</p>

          <p>
            Designed & Developed by <strong>Vaibhavi Sengar</strong>
          </p>

        </div>

      </Card>

    </div>
  );
};

export default Settings;