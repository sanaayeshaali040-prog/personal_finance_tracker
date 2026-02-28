import React, { useState } from "react";
import { Plus, Search, Filter, TrendingDown, Calendar } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Expenses = () => {
  const [showForm, setShowForm] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    category: "",
    description: "",
    payment: "",
    amount: "",
  });
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.category) return;
    setExpenses([...expenses, { ...formData, amount: Number(formData.amount) }]);
    setFormData({ date: "", category: "", description: "", payment: "", amount: "" });
    setShowForm(false);
  };

  // Filtered expenses
  const filteredExpenses = expenses.filter(
    (item) =>
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Aggregate data for chart (sum amounts per category)
  const chartData = Object.values(
    filteredExpenses.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = { category: item.category, amount: 0 };
      acc[item.category].amount += item.amount;
      return acc;
    }, {})
  );

  return (
    <div className="p-8 bg-[#15173D] min-h-screen text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <TrendingDown /> Expenses
        </h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[#982598] rounded-lg hover:bg-[#E491C9] hover:text-[#15173D] transition"
        >
          <Plus size={18} /> Add Expense
        </button>
      </div>

      {/* ADD EXPENSE FORM */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-[#1F224F] p-6 rounded-xl border border-[#E491C9] mb-10 grid md:grid-cols-2 gap-4"
        >
          <input type="date" name="date" value={formData.date} onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9]" required />
          <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9]" required />
          <input type="text" name="description" placeholder="Description" value={formData.description} onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9]" />
          <input type="text" name="payment" placeholder="Payment Method" value={formData.payment} onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9]" />
          <input type="number" name="amount" placeholder="Amount" value={formData.amount} onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9] md:col-span-2" required />
          <button type="submit"
            className="mt-2 px-6 py-2 bg-[#982598] rounded-lg hover:bg-[#E491C9] hover:text-[#15173D] transition md:col-span-2">
            Save Expense
          </button>
        </form>
      )}

      {/* SEARCH AND FILTER */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 bg-[#1F224F] px-4 py-2 rounded-lg border border-[#E491C9] w-full md:w-1/3">
          <Search size={18} />
          <input type="text" placeholder="Search expenses..." className="bg-transparent outline-none w-full text-white"
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex items-center gap-2 bg-[#1F224F] px-4 py-2 rounded-lg border border-[#E491C9] cursor-pointer">
          <Filter size={18} />
          <span>Filter</span>
        </div>
      </div>

      {/* EXPENSE TABLE */}
      <div className="bg-[#1F224F] rounded-xl border border-[#E491C9] overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#982598] text-white">
            <tr>
              <th className="p-4">Date</th>
              <th className="p-4">Category</th>
              <th className="p-4">Description</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.length > 0 ? filteredExpenses.map((item, index) => (
              <tr key={index} className="border-t border-[#E491C9] hover:bg-[#15173D]">
                <td className="p-4">{item.date}</td>
                <td className="p-4">{item.category}</td>
                <td className="p-4">{item.description}</td>
                <td className="p-4">{item.payment}</td>
                <td className="p-4 text-red-400">${item.amount}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-400">
                  No expenses found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* SPENDING OVERVIEW CHART */}
      <div className="mt-10 bg-[#1F224F] p-6 rounded-xl border border-[#E491C9]">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Calendar /> Spending Overview
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="category" stroke="#F1E9E9" />
              <YAxis stroke="#F1E9E9" />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#982598" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Expenses;