import { useEffect, useState } from "react";

export default function usePomodoro() {
  const saved = JSON.parse(localStorage.getItem("timer"));

const [mode, setMode] = useState(
  saved?.mode ?? "focus"
);

const [seconds, setSeconds] = useState(
  saved?.seconds ?? 25 * 60
);

const [isRunning, setIsRunning] = useState(
  saved?.isRunning ?? false
);

  useEffect(() => {
  localStorage.setItem(
    "timer",
    JSON.stringify({ seconds, mode, isRunning })
  );
}, [seconds, mode, isRunning]);

  useEffect(() => {
  if (seconds === 0 && mode === "focus") {
    setFocusSessions((prev) => prev + 1);
  }
}, [seconds]);

useEffect(() => {
  localStorage.setItem(
    "timer",
    JSON.stringify({
      seconds,
      mode,
      isRunning,
    })
  );
}, [seconds, mode, isRunning]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setMode((m) => (m === "focus" ? "break" : "focus"));
          return mode === "focus" ? 5 * 60 : 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, mode]);

  const reset = () => {
    setIsRunning(false);
    setMode("focus");
    setSeconds(25 * 60);
  };

  return {
    seconds,
    isRunning,
    setIsRunning,
    reset,
    mode,
  };
}