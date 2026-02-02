import { useContext } from "react";
import { entryData } from "../ContextData";
import { Chart } from "../Components/Chart";
import Cards from "../Components/Cards";
import { Navbar } from "../Components/Navbar";

export function Statistics() {
    const { entries } = useContext(entryData);

    const categoryEmoji = {
        food: "🍔",
        transport: "🚕",
        shopping: "🛒",
        rent: "🏠",
        salary: "💵",
        bonus: "💰",
        electricity: "💡",
        debt: "📉",
        investment: "📈",
        entertainment: "🎉",
        medical: "🩺",
        other: "📦",
    };

    return (
        <div className="flex flex-col pb-16 bg-gray-800 min-h-screen text-gray-100 p-4 md:p-6 space-y-6">
            <Chart />

            {/* Categories Section */}
            <div>
                <h3 className="text-gray-300 font-semibold mb-4 text-lg">📊 Categories Overview</h3>

                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {entries.map((elem) => (
                        <li
                            key={elem.id}
                            className="bg-[#1F3C88] text-white p-4 sm:p-5 md:p-6 rounded-xl h-32 sm:h-36 md:h-40 lg:h-48 flex flex-col justify-between hover:scale-[1.03] transition"
                        >
                            {/* Top */}
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">
                                    {categoryEmoji[elem.category.toLowerCase()] || "📦"}
                                </span>
                                <span className="font-semibold text-base capitalize truncate">
                                    {elem.category}
                                </span>
                            </div>

                            {/* Bottom */}
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-xs opacity-70">{elem.date}</p>
                                    <p
                                        className={`text-sm font-medium opacity-90 ${elem.type === "income" ? "text-green-400" : "text-red-400"
                                            }`}
                                    >
                                        {elem.type === "income" ? "+ " : "- "}₹ {elem.amount}
                                    </p>
                                </div>
                            </div>
                        </li>

                    ))}
                </ul>
            </div>
        </div>
    );
}
