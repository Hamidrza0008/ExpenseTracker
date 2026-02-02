import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <div className="w-full h-16 bg-gray-800 shadow-sm rounded-2xl flex items-center justify-between px-4 md:px-6">
      
      {/* Logo */}
      <h1 className="text-sm md:text-xl font-bold text-cyan-400 tracking-wide">
        Expense Tracker
      </h1>

      {/* Right Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Add New Button */}
        <NavLink to="/addnew">
          <button className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1 md:py-2 rounded-lg bg-cyan-400 text-gray-900 hover:bg-cyan-500 transition shadow-sm text-xs md:text-sm">
            <span className="text-base md:text-lg">➕</span>
            <span className="hidden md:inline font-medium">Add New</span>
          </button>
        </NavLink>

        {/* Icons */}
        <button className="text-lg md:text-xl text-gray-300 hover:text-cyan-400 transition">
          🔔
        </button>

        <button className="text-lg md:text-xl text-gray-300 hover:text-cyan-400 transition">
          ⚙️
        </button>
      </div>
    </div>
  );
}
