import { FaSearch, FaFire } from "react-icons/fa";
import { useDashboard } from "../../context/DashboardContext";

const Navbar = () => {
  const now = new Date();
  const { streak = 0 } = useDashboard();

  const hour = now.getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 18) greeting = "Good Afternoon";

  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">

      <div>

        <h1 className="text-2xl font-bold text-slate-800">
          {date}
        </h1>

      </div>

      <div className="flex items-center gap-6">

  {/* Search */}

  <div className="relative">

    <FaSearch className="absolute left-4 top-3 text-slate-400" />

    <input
      type="text"
      placeholder="Search..."
      className="pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />

  </div>

  {/* Streak */}

  <div className="flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-xl font-semibold">

    <FaFire />

    <span>
      {streak} Day Streak
    </span>

  </div>

</div>

    </header>
  );
};

export default Navbar;