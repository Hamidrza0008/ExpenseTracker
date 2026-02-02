import { useContext } from "react";
import { entryData } from "../ContextData";
import { NavLink } from "react-router-dom";

export const Recents = () => {
  const { entries } = useContext(entryData);

  const lastFiveEntries = entries.slice(-5);

  const categoryEmoji = {
    food: "🍔",
    transport: "🚕",
    shopping: "🛒",
    rent: "🏠",
    bonus: "💰",
    electricity: "💡",
    salary: "💵",
    debt: "📉",
    investment: "📈",
    other: "📦",
  };

  return (
    <div className="bg-gray-800 rounded-2xl shadow-md p-4 sm:p-6 mb-2">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-100 text-base sm:text-lg">
          📄 Recent Transactions
        </h3>
        <NavLink to={"/transaction"}>
          <button className="text-xs sm:text-sm text-cyan-400 font-medium hover:text-cyan-300 cursor-pointer rounded-2xl px-2 py-1">
            View All
          </button>
        </NavLink>
      </div>

      {/* List */}
      <ul className="divide-y divide-gray-700">
        {lastFiveEntries.map((entry, index) => (
          <li key={index} className="flex justify-between items-center py-2 sm:py-3">
            {/* Left Side */}
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-xl sm:text-2xl">
                {categoryEmoji[entry.category.toLowerCase()] || categoryEmoji.other}
              </span>
              <div className="flex flex-col">
                <p className="font-medium text-gray-100 text-sm sm:text-base capitalize truncate">
                  {entry.category}
                </p>
                <p className="text-xs sm:text-sm text-gray-400">
                  {entry.date}
                </p>
              </div>
            </div>

            {/* Right Side - amount colored by type */}
            <span
              className={`font-semibold text-sm sm:text-base ${
                entry.type === "income" ? "text-green-400" : "text-red-400"
              }`}
            >
              {entry.type === "income" ? "+ " : "- "}₹{entry.amount}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
