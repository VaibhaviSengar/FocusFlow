import { differenceInCalendarDays } from "date-fns";
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});

const safeJSON = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
};
  const [focusSessions, setFocusSessions] = useState(() =>
  safeJSON("focusSessions", 0)
);

const [dailyHistory, setDailyHistory] = useState(() =>
  safeJSON("dailyHistory", [])
);

const [lastOpenDate, setLastOpenDate] = useState(() =>
  safeJSON("lastOpenDate", new Date().toDateString())
);

  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });

  const [goals, setGoals] = useState(() => {
    return JSON.parse(localStorage.getItem("goals")) || [];
  });

  const [pomodoro, setPomodoro] = useState(() =>
  safeJSON("pomodoro", {
    mode: "focus",
    secondsLeft: 1500,
    isRunning: false,
  })
);

useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("focusSessions", JSON.stringify(focusSessions));
  }, [focusSessions]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
  localStorage.setItem("pomodoro", JSON.stringify(pomodoro));
 }, [pomodoro]);

 useEffect(() => {
  localStorage.setItem(
    "dailyHistory",
    JSON.stringify(dailyHistory)
  );
}, [dailyHistory]);

useEffect(() => {
  localStorage.setItem(
    "lastOpenDate",
    JSON.stringify(lastOpenDate)
  );
}, [lastOpenDate]);

  const completedTasks = tasks.filter((t) => t.completed).length;
  const completedDates = [
  ...new Set(
    tasks
      .filter(task => task.completed && task.completedAt)
      .map(task =>
        new Date(task.completedAt).toDateString()
      )
  ),
].sort(
  (a, b) => new Date(b) - new Date(a)
);

let streak = 0;

if (completedDates.length > 0) {
  let current = new Date(completedDates[0]);

  const today = new Date();

  // If latest completion isn't today or yesterday,
  // streak is broken.
  const gap = differenceInCalendarDays(today, current);

  if (gap <= 1) {
    streak = 1;

    for (let i = 1; i < completedDates.length; i++) {
      const next = new Date(completedDates[i]);

      if (
        differenceInCalendarDays(current, next) === 1
      ) {
        streak++;
        current = next;
      } else {
        break;
      }
    }
  }
}
  const today = new Date();

const tasksToday = tasks.filter((task) => {
  if (!task.completedAt) return false;

  const completedDate = new Date(task.completedAt);

  return completedDate.toDateString() === today.toDateString();
}).length;

const tasksThisWeek = tasks.filter((task) => {
  if (!task.completedAt) return false;

  const completedDate = new Date(task.completedAt);

  const diff =
    (today - completedDate) / (1000 * 60 * 60 * 24);

  return diff >= 0 && diff < 7;
}).length;

const tasksThisMonth = tasks.filter((task) => {
  if (!task.completedAt) return false;

  const completedDate = new Date(task.completedAt);

  return (
    completedDate.getMonth() === today.getMonth() &&
    completedDate.getFullYear() === today.getFullYear()
  );
}).length;

  const productivityScore = Math.min(
    100,
    completedTasks * 8 +
      focusSessions * 6 +
      goals.length * 4 +
      notes.length * 2
  );

  return (
    <DashboardContext.Provider
      value={{
        tasks,
        setTasks,
        notes,
        setNotes,
        goals,
        setGoals,
        focusSessions,
        setFocusSessions,
        completedTasks,
        productivityScore,
        pomodoro,
        setPomodoro,
        tasksToday,
        tasksThisWeek,
        tasksThisMonth,
        streak,
        dailyHistory,
setDailyHistory,
lastOpenDate,
setLastOpenDate,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);