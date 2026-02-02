import { useContext } from "react";
import { entryData } from "../ContextData";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function Chart() {
  const { entries } = useContext(entryData);

  const categoryConfig = {
    salary: { label: "Salary", color: "#00e0ff", emoji: "💰" },
    debt: { label: "Debt", color: "#ff4d6d", emoji: "📉" },
    freelance: { label: "Freelance", color: "#ffb84d", emoji: "💻" },
    food: { label: "Food", color: "#f97316", emoji: "🍔" },
    transport: { label: "Transport", color: "#0ea5e9", emoji: "🚗" },
    rent: { label: "Rent", color: "#64748b", emoji: "🏠" },
    electricity: { label: "Electricity", color: "#eab308", emoji: "💡" },
    other: { label: "Other", color: "#6b7280", emoji: "📦" },
  };

  const incomeDataMap = {};
  const expenseDataMap = {};

  entries.forEach((e) => {
    const cat = e.category.toLowerCase();
    const amount = Number(e.amount);
    if (e.type === "income") incomeDataMap[cat] = (incomeDataMap[cat] || 0) + amount;
    if (e.type === "expense") expenseDataMap[cat] = (expenseDataMap[cat] || 0) + amount;
  });

  const incomeChartData = Object.keys(incomeDataMap).map((key) => ({
    name: categoryConfig[key]?.label || key,
    amount: incomeDataMap[key],
    color: categoryConfig[key]?.color,
    emoji: categoryConfig[key]?.emoji,
  }));

  const expenseChartData = Object.keys(expenseDataMap).map((key) => ({
    name: categoryConfig[key]?.label || key,
    amount: expenseDataMap[key],
    color: categoryConfig[key]?.color,
    emoji: categoryConfig[key]?.emoji,
  }));

  // Responsive heights and radius for mobile vs desktop
  const getChartHeight = () => window.innerWidth < 640 ? 120 : 180; // mobile vs larger screens
  const getOuterRadius = () => window.innerWidth < 640 ? 50 : 70;

  return (
    <div className="bg-gray-800 rounded-2xl shadow-md p-3 sm:p-4 mb-2">
      <h3 className="font-semibold text-cyan-400 mb-3 text-center text-sm sm:text-base">
        💰 Income & 💸 Expense
      </h3>

      <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-around">
        {/* Income */}
        <div className="flex-1 bg-gray-900 p-2 sm:p-3 rounded-xl shadow-md">
          <h4 className="font-medium text-gray-100 text-center text-xs sm:text-sm mb-2">
            Income
          </h4>
          <ResponsiveContainer width="100%" height={getChartHeight()}>
            <PieChart>
              <Pie
                data={incomeChartData}
                dataKey="amount"
                nameKey="name"
                outerRadius={getOuterRadius()}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {incomeChartData.map((item, index) => (
                  <Cell key={index} fill={item.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  borderRadius: "6px",
                  border: "none",
                  color: "#fff",
                }}
                formatter={(value) => `₹ ${value}`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Expense */}
        <div className="flex-1 bg-gray-900 p-2 sm:p-3 rounded-xl shadow-md">
          <h4 className="font-medium text-gray-100 text-center text-xs sm:text-sm mb-2">
            Expense
          </h4>
          <ResponsiveContainer width="100%" height={getChartHeight()}>
            <PieChart>
              <Pie
                data={expenseChartData}
                dataKey="amount"
                nameKey="name"
                outerRadius={getOuterRadius()}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {expenseChartData.map((item, index) => (
                  <Cell key={index} fill={item.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  borderRadius: "6px",
                  border: "none",
                  color: "#fff",
                }}
                formatter={(value) => `₹ ${value}`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
