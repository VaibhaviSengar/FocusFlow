import {
  FaBullseye,
  FaCheckCircle,
  FaFire,
  FaClock,
} from "react-icons/fa";

const stats = [
  {
    id: 1,
    title: "Today's Focus",
    value: "0h",
    subtitle: "Track your focus time",
    icon: FaBullseye,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    id: 2,
    title: "Tasks Completed",
    value: "0",
    subtitle: "No tasks completed yet",
    icon: FaCheckCircle,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    id: 3,
    title: "Current Streak",
    value: "0 Days",
    subtitle: "Start today!",
    icon: FaFire,
    color: "text-orange-500",
    bg: "bg-orange-100",
  },
  {
    id: 4,
    title: "Focus Sessions",
    value: "0",
    subtitle: "Pomodoro sessions",
    icon: FaClock,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
];

export default stats;