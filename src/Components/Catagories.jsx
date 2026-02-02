import { useContext } from "react";
import { entryData } from "../ContextData";

function Categories() {
  const { entries } = useContext(entryData);

  const categoryEmoji = {
    food: "🍔",
    transport: "🚕",
    shopping: "🛒",
    rent: "🏠",
    bonus: "💰",
    electricity: "💡",
    salary: "💵",
    debt: "📉",
    other: "📦",
  };

  return (
    <div className="bg-gray-800 rounded-2xl shadow-md p-3 sm:p-4 mt-4">
      <h3 className="font-semibold text-cyan-400 mb-3 text-sm sm:text-base md:text-lg text-center sm:text-left">
        Categories
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
        {entries.map((elem, index) => (
          <li
            key={index}
            className="bg-gray-900 text-gray-100 p-2 sm:p-3 rounded-xl h-24 sm:h-28 flex flex-col justify-between hover:scale-105 transition-transform cursor-pointer shadow-md"
          >
            {/* Top Section */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Emoji */}
              <span className="text-xl sm:text-2xl md:text-3xl">
                {categoryEmoji[elem.category.toLowerCase()] || "📦"}
              </span>

              {/* Category */}
              <span className="font-semibold text-xs sm:text-sm md:text-base capitalize truncate">
                {elem.category}
              </span>
            </div>

            {/* Bottom Section */}
            <div>
              {/* Date */}
              <p className="text-[10px] sm:text-xs text-gray-400 truncate">
                {elem.date}
              </p>

              {/* Amount */}
              <p
                className={`text-xs sm:text-sm font-medium truncate ${
                  elem.type === "income" ? "text-green-400" : "text-red-400"
                }`}
              >
                {elem.type === "income" ? "+ " : "- "}₹ {elem.amount}
              </p>
            </div>
          </li>
        ))}
      </div>
    </div>
  );
}

export default Categories;
