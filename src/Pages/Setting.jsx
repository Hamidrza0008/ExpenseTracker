import { useState } from "react";

export function Setting() {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`${darkMode ? "bg-gray-800 pb-14 text-gray-100" : "bg-gray-100 text-gray-900"} min-h-screen p-4 sm:p-6 flex flex-col gap-6`}>

      {/* Page Header */}
      <h1 className="text-xl sm:text-2xl font-bold mb-4">⚙️ Settings</h1>

      {/* Profile Card */}
      <div className="bg-[#1F3C88] p-4 sm:p-6 rounded-2xl shadow flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="profile"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white"
          />
          <div>
            <h2 className="font-semibold text-base sm:text-lg">Hamid Rza</h2>
            <p className="text-xs sm:text-sm opacity-70">hamid@example.com</p>
          </div>
        </div>
        <button
          onClick={() => alert("Profile Edit Clicked!")}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-white text-[#1F3C88] font-semibold rounded-xl hover:bg-gray-200 transition text-sm sm:text-base"
        >
          Edit Profile
        </button>
      </div>

      {/* Theme Toggle */}
      <div className="bg-white dark:bg-gray-700 p-4 sm:p-6 rounded-2xl shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
        <div>
          <h3 className="font-medium text-gray-700 dark:text-gray-200 text-sm sm:text-base">🌙 Dark Mode</h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300">Switch between dark and light theme</p>
        </div>
        <button
          onClick={toggleTheme}
          className={`px-3 sm:px-4 py-2 rounded-lg font-medium ${darkMode ? "bg-gray-900 text-white" : "bg-gray-300 text-gray-900"} transition text-sm sm:text-base`}
        >
          {darkMode ? "ON" : "OFF"}
        </button>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {[
          { name: "Notification Settings", emoji: "🔔" },
          { name: "Privacy & Security", emoji: "🔒" },
          { name: "Payment Methods", emoji: "💳" },
          { name: "Language", emoji: "🌐" },
          { name: "Help & Support", emoji: "❓" },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#1F3C88] text-white p-3 sm:p-4 rounded-xl shadow hover:scale-[1.03] transition cursor-pointer flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
          >
            <span className="text-xl sm:text-2xl">{item.emoji}</span>
            <span className="font-medium">{item.name}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
