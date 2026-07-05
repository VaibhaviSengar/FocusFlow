import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import usePomodoro from "../hooks/usePomodoro";
import { useState } from "react";
import { useDashboard } from "../context/DashboardContext";

const Timer = () => {

  const [focusMin, setFocusMin] = useState(25);
  const [breakMin, setBreakMin] = useState(5);

  const { setFocusSessions } = useDashboard();

  const handleSessionComplete = () => {
    setFocusSessions((prev) => prev + 1);
  };

  const {
    seconds,
    isRunning,
    setIsRunning,
    reset,
    mode,
  updateTimes,
  focusTime,
  breakTime
  } = usePomodoro(handleSessionComplete);

  const formatTime = (sec) => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
};

const totalTime = mode === "focus" ? focusTime : breakTime;

const percentage =
  totalTime > 0
    ? ((totalTime - seconds) / totalTime) * 100
    : 0;


  return (
  <div className="flex items-center justify-center min-h-[70vh]">

    <div className="w-full max-w-md bg-white/70 backdrop-blur-xl shadow-2xl rounded-3xl p-8 text-center border border-gray-200">

      {/* Title */}
      <h1 className="text-3xl font-bold mb-2">🍅 Pomodoro Focus</h1>

      <p className="text-gray-500 mb-6">
        Stay focused. Take breaks. Build discipline.
      </p>

      {/* Mode */}
      <div className="mb-6">
        <span className={`px-4 py-1 rounded-full text-sm font-semibold ${
          mode === "focus"
            ? "bg-red-100 text-red-600"
            : "bg-blue-100 text-blue-600"
        }`}>
          {mode === "focus" ? "🔥 Focus Mode" : "☕ Break Mode"}
        </span>
      </div>

      {/* Circular Timer */}
      <div className="w-48 h-48 mx-auto mb-8">
        <CircularProgressbar
          value={percentage}
          text={formatTime(seconds)}
          styles={buildStyles({
            textColor: "#111827",
            pathColor: mode === "focus" ? "#ef4444" : "#3b82f6",
            trailColor: "#e5e7eb",
            textSize: "16px",
          })}
        />
      </div>

      {/* Custom Time Inputs */}
      <div className="flex gap-2 justify-center mb-6">

        <input
          type="number"
          value={focusMin}
          onChange={(e) => setFocusMin(e.target.value)}
          className="border rounded-xl p-2 w-20 text-center focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Focus"
        />

        <input
          type="number"
          value={breakMin}
          onChange={(e) => setBreakMin(e.target.value)}
          className="border rounded-xl p-2 w-20 text-center focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Break"
        />

        <button
          onClick={() => {reset();}}
          className="bg-indigo-600 text-white px-3 py-2 rounded-xl hover:bg-indigo-700 transition"
        >
          Apply
        </button>

      </div>

      {/* Controls */}
      <div className="flex justify-center gap-3">

        <button
          onClick={() => setIsRunning(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl shadow-md transition"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-xl shadow-md transition"
        >
          Pause
        </button>

        <button
          onClick={reset}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl shadow-md transition"
        >
          Reset
        </button>

      </div>

    </div>

  </div>
);
};

export default Timer;