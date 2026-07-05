import logo from "../../assets/MyLogo.png";
import {
  FaHome,
  FaClock,
  FaTasks,
  FaChartBar,
  FaBullseye,
  FaStickyNote,
  FaCog,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: <FaHome />, path: "/" },
  { name: "Focus Timer", icon: <FaClock />, path: "/timer" },
  { name: "Tasks", icon: <FaTasks />, path: "/tasks" },
  { name: "Analytics", icon: <FaChartBar />, path: "/analytics" },
  { name: "Goals", icon: <FaBullseye />, path: "/goals" },
  { name: "Notes", icon: <FaStickyNote />, path: "/notes" },
  { name: "Settings", icon: <FaCog />, path: "/settings" },
];

const Sidebar = () => {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">

      <div className="flex items-center gap-3 mb-10">

  <img
    src={logo}
    alt="ZyroWeb"
    className="w-10 h-10 object-contain rounded-lg"
  />

  <h1 className="text-3xl font-bold text-blue-400">
    FocusFlow
  </h1>

</div>

      <nav className="space-y-2">

        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}

      </nav>

    </aside>
  );
};

export default Sidebar;