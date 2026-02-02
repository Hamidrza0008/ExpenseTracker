import { useContext, useEffect, useState } from "react";
import { entryData } from "../ContextData";
import { useSearchParams, useNavigate } from "react-router-dom";

export function Addnew() {
  const { entries, setEntries } = useContext(entryData);

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [note, setNote] = useState("");
  const [type, setType] = useState("income");
  const [success, setSuccess] = useState(false);

  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");
  const id = editId ? Number(editId) : Date.now();
  const navigate = useNavigate();

  // Prefill for editing
  useEffect(() => {
    if (!editId || entries.length === 0) return;
    const entry = entries.find((item) => item.id === Number(editId));
    if (!entry) return;

    setType(entry.type);
    setAmount(entry.amount);
    setCategory(entry.category);
    setDate(entry.date);
    setPaymentMethod(entry.paymentMethod);
    setNote(entry.note);
  }, [editId, entries]);

  const resetForm = () => {
    setAmount("");
    setCategory("");
    setDate("");
    setPaymentMethod("");
    setNote("");
    setType("income");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEntry = { id, type, amount, category, date, paymentMethod, note };
    if (editId) {
      setEntries((prev) => prev.map((item) => (item.id === Number(editId) ? newEntry : item)));
    } else {
      setEntries((prev) => [...prev, newEntry]);
    }
    setSuccess(true);
    resetForm();

    setTimeout(() => {
      setSuccess(false);
      navigate("/", { replace: true });
    }, 1500);
  };

  return (
    <div className="flex flex-col bg-gray-800 min-h-screen pb-16 sm:pb-10 text-gray-100 p-4 sm:p-6">

      <div className="flex justify-center mt-4">
        <div className="w-full max-w-md sm:max-w-2xl bg-gray-900 rounded-2xl shadow-lg p-4 sm:p-8">

          <h1 className="text-xl sm:text-2xl font-bold mb-4 text-white text-center">
            {editId ? "Edit Transaction" : "Add New Transaction"}
          </h1>

          {/* Success Message */}
          {success && (
            <p className="mb-3 text-green-400 font-medium text-center text-sm sm:text-base">
              ✅ Transaction {editId ? "updated" : "added"} successfully!
            </p>
          )}

          {/* Type Selector */}
          <div className="flex gap-2 sm:gap-4 mb-4">
            <button
              type="button"
              className={`flex-1 py-2 sm:py-3 rounded-xl font-medium text-sm sm:text-base transition ${
                type === "income"
                  ? "bg-[#1F3C88] text-white hover:bg-[#162f6b]"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
              onClick={() => setType("income")}
            >
              ➕ Income
            </button>

            <button
              type="button"
              className={`flex-1 py-2 sm:py-3 rounded-xl font-medium text-sm sm:text-base transition ${
                type === "expense"
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
              onClick={() => setType("expense")}
            >
              ➖ Expense
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

            {/* Amount */}
            <div>
              <label className="text-xs sm:text-sm text-gray-300">Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="₹ Enter amount"
                className="mt-1 w-full rounded-lg p-2 sm:p-3 bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-xs sm:text-sm text-gray-300">
                {type === "income" ? "Income Source" : "Expense Category"}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-lg p-2 sm:p-3 bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
                required
              >
                <option value="">Select {type === "income" ? "Income Source" : "Category"}</option>
                {type === "income" ? (
                  <>
                    <option value="salary">Salary</option>
                    <option value="freelance">Freelance</option>
                    <option value="bonus">Bonus</option>
                    <option value="debt">Debt Received</option>
                    <option value="investment">Investment</option>
                    <option value="other">Other Income</option>
                  </>
                ) : (
                  <>
                    <option value="food">Food</option>
                    <option value="transport">Transport</option>
                    <option value="rent">Rent</option>
                    <option value="entertainment">Entertainment</option>
                    <option value="shopping">Shopping</option>
                    <option value="electricity">Electricity</option>
                    <option value="medical">Medical</option>
                    <option value="other">Other Expense</option>
                  </>
                )}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="text-xs sm:text-sm text-gray-300">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-lg p-2 sm:p-3 bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
                required
              />
            </div>

            {/* Payment Method */}
            <div>
              <label className="text-xs sm:text-sm text-gray-300">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mt-1 w-full rounded-lg p-2 sm:p-3 bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
                required
              >
                <option value="">Select method</option>
                <option value="cash">Cash</option>
                <option value="upi">UPI</option>
                <option value="card">Card</option>
              </select>
            </div>

            {/* Note */}
            <div className="sm:col-span-2">
              <label className="text-xs sm:text-sm text-gray-300">Note (optional)</label>
              <textarea
                rows="3"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write something..."
                className="mt-1 w-full rounded-lg p-2 sm:p-3 bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`sm:col-span-2 mt-3 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold transition w-full ${
                editId
                  ? "bg-[#1F3C88] hover:bg-[#162f6b] text-white"
                  : type === "income"
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-red-500 hover:bg-red-600 text-white"
              }`}
            >
              {editId ? "Update Transaction" : type === "income" ? "Add Income" : "Add Expense"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
