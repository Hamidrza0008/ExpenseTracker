import { useContext } from "react";
import { entryData } from "../ContextData";

const Cards = () => {
  const { entries } = useContext(entryData);

  const totalAmount = entries
    .filter((e) => e.type === "income")
    .reduce((acc, e) => acc + Number(e.amount), 0);

  const totalExpense = entries
    .filter((e) => e.type === "expense")
    .reduce((acc, e) => acc + Number(e.amount), 0);

  const balance = totalAmount - totalExpense;

  const cardData = [
    { label: "💎 Total Balance", amount: balance, color: "text-cyan-400" },
    { label: "🛒 Total Expense", amount: totalExpense, color: "text-red-400" },
    { label: "💰 Total Income", amount: totalAmount, color: "text-green-400" },
  ];

  return (
    <div className="mt-2">
      {/* Horizontal scroll on mobile, grid on md+ */}
      <div className="flex gap-4 overflow-x-auto md:grid md:grid-cols-3">
        {cardData.map((card, index) => (
          <div
            key={index}
            className={`min-w-[180px] md:min-w-0 bg-gradient-to-r from-gray-700 to-gray-800 ${card.color} p-3 rounded-xl shadow-md flex flex-col items-start flex-shrink-0`}
          >
            <p className="text-xs sm:text-sm md:text-sm flex items-center gap-1">
              {card.label}
            </p>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold mt-1">
              ₹{card.amount}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;
