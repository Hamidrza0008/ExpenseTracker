import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

export function Sidebar() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const links = [
    { to: "/", label: "Home", icon: "🏠" },
    { to: "/transaction", label: "Transactions", icon: "💸" },
    { to: "/statictis", label: "Statistics", icon: "📊" },
    { to: "/setting", label: "Settings", icon: "⚙️" },
    { to: "/addnew", label: "New", icon: "➕" },
  ];

  const activeClass = "bg-cyan-400 text-gray-900";
  const inactiveClass = "text-gray-300 hover:bg-gray-700 hover:text-white";

  // --- Mobile Footer Sidebar ---
 // --- Mobile Footer Sidebar ---
if (isMobile) {
  return (
    <div className="fixed h-14 bottom-0 left-0 right-0 bg-gray-900 shadow-inner flex justify-around items-center py-2 px-3 z-50 rounded-t-2xl">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `flex flex-col items-center text-[10px] sm:text-xs transition px-3 py-2 ${
              isActive
                ? "bg-cyan-400 text-gray-900 rounded-xl" // ✅ Rounded active background
                : "text-gray-300 hover:bg-gray-700 hover:text-white rounded-xl" // optional: also rounded on hover
            }`
          }
        >
          <span className="text-xl sm:text-2xl">{link.icon}</span>
          <span className="truncate">{link.label}</span>
        </NavLink>
      ))}
    </div>
  );
}


  // --- Desktop Sidebar ---
  return (
    <div className="w-56 h-screen bg-gray-800 shadow-lg flex flex-col py-6 px-4 rounded-3xl">
      <div className="flex flex-col items-center mb-10">
        <img
          src="https://i.pravatar.cc/100?img=12"
          alt="profile"
          className="w-20 h-20 rounded-full border-2 border-cyan-400 shadow-md"
        />
        <p className="mt-3 text-gray-100 font-semibold text-lg">Hi, Hamid 👋</p>
      </div>

      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-4 p-3 rounded-xl transition ${isActive ? activeClass : inactiveClass}`
            }
          >
            <span className="text-xl">{link.icon}</span>
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
