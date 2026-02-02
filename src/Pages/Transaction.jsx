import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { entryData } from "../ContextData";

export function Transaction() {
  const { entries, setEntries } = useContext(entryData);
  const navigate = useNavigate();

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
    entertainment: "🎉",
    medical: "🩺",
    other: "📦",
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      setEntries((prev) => prev.filter((entry) => entry.id !== id));
    }
  };

  return (
    <div className="flex flex-col bg-gray-800 min-h-screen text-gray-100  p-4 md:p-6 space-y-4">
      <h1 className="text-2xl md:text-3xl font-semibold mb-2">
        💳 Transactions
      </h1>

      {/* Header Row - only desktop */}
      <div className="hidden md:flex bg-gray-700 p-3 rounded-xl text-gray-200 font-semibold text-sm">
        <div className="flex-1">Category</div>
        <div className="w-28">Date</div>
        <div className="w-24 text-right">Amount</div>
        <div className="w-20 text-center">Type</div>
        <div className="w-28 text-center">Action</div>
      </div>

      {/* Transactions List */}
      <ul className="space-y-3">
        {entries.map((elem) => (
          <li
            key={elem.id}
            className="flex flex-col md:flex-row md:items-center bg-gray-900 rounded-xl p-3 md:p-4 hover:bg-gray-800 transition"
          >
            {/* Category + Emoji */}
            <div className="flex items-center gap-3 md:flex-1">
              <div className="text-2xl md:text-3xl bg-blue-700 text-white w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full">
                {categoryEmoji[elem.category.toLowerCase()] || "📦"}
              </div>
              <span className="capitalize font-medium text-sm md:text-base">
                {elem.category}
              </span>
            </div>

            {/* Date */}
            <div className="text-gray-400 text-xs md:text-sm mt-1 md:mt-0 md:w-28">
              {elem.date}
            </div>

            {/* Amount */}
            <div
              className={`text-xs md:text-sm mt-1 md:mt-0 md:w-24 text-right font-semibold ${
                elem.type === "income" ? "text-green-400" : "text-red-400"
              }`}
            >
              {elem.type === "income" ? "+ " : "- "}₹{elem.amount}
            </div>

            {/* Type */}
            <div
              className={`text-xs md:text-sm mt-1 md:mt-0 md:w-20 text-center font-medium ${
                elem.type === "income" ? "text-green-400" : "text-red-400"
              }`}
            >
              {elem.type}
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-2 md:mt-0 md:w-28 justify-center">
              <button
                title="Edit"
                onClick={() => navigate(`/addnew?id=${elem.id}`)}
                className="bg-blue-600 hover:bg-blue-700 p-2 rounded-xl shadow-md transition transform hover:scale-110 text-white text-sm md:text-base"
              >
                ✏️
              </button>
              <button
                title="Delete"
                onClick={() => handleDelete(elem.id)}
                className="bg-red-600 hover:bg-red-700 p-2 rounded-xl shadow-md transition transform hover:scale-110 text-white text-sm md:text-base"
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
