import React, { useState } from "react";

const IncomePage = () => {
  const [incomes, setIncomes] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    source: "",
    category: "",
    date: "",
    recurring: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIncomes([...incomes, { ...form, id: Date.now() }]);
    setForm({
      amount: "",
      source: "",
      category: "",
      date: "",
      recurring: false,
    });
  };

  const totalIncome = incomes.reduce(
    (acc, curr) => acc + Number(curr.amount),
    0
  );

  return (
    <div className="p-8 bg-[#15173D] min-h-screen text-white">

      {/* 🔹 Overview Section */}
      <h1 className="text-3xl font-bold mb-6">Income Overview</h1>

      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-[#982598] p-6 rounded-xl shadow">
          <p className="text-sm">Total Income</p>
          <h2 className="text-2xl font-bold mt-2">${totalIncome}</h2>
        </div>

        <div className="bg-[#982598] p-6 rounded-xl shadow">
          <p className="text-sm">Transactions</p>
          <h2 className="text-2xl font-bold mt-2">{incomes.length}</h2>
        </div>

        <div className="bg-[#982598] p-6 rounded-xl shadow">
          <p className="text-sm">Recurring Income</p>
          <h2 className="text-2xl font-bold mt-2">
            {incomes.filter(i => i.recurring).length}
          </h2>
        </div>
      </div>

      {/* 🔹 Add Income Form */}
      <div className="bg-[#1E204F] p-6 rounded-xl mb-10">
        <h2 className="text-xl font-semibold mb-4">Add Income</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="Amount"
            required
            className="p-2 rounded text-gray-400"
          />

          <input
            type="text"
            name="source"
            value={form.source}
            onChange={handleChange}
            placeholder="Source"
            required
            className="p-2 rounded text-gray-400"
          />

          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Category (Salary, Freelance...)"
            className="p-2 rounded text-gray-400"
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="p-2 rounded text-gray-400"
          />

          <label className="flex items-center gap-2 col-span-2">
            <input
              type="checkbox"
              name="recurring"
              checked={form.recurring}
              onChange={handleChange}
            />
            Recurring Income
          </label>

          <button
            type="submit"
            className="col-span-2 bg-[#E491C9] text-[#15173D] py-2 rounded-lg hover:opacity-90"
          >
            Add Income
          </button>
        </form>
      </div>

      {/* 🔹 Income Transactions Table */}
      <div className="bg-[#1E204F] p-6 rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Income Transactions</h2>

        {incomes.length === 0 ? (
          <p className="text-gray-400">No income added yet.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#E491C9]">
                <th className="py-2 ">Date</th>
                <th>Source</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Recurring</th>
              </tr>
            </thead>
            <tbody>
              {incomes.map((income) => (
                <tr key={income.id} className="border-b border-gray-600">
                  <td className="py-2">{income.date}</td>
                  <td>{income.source}</td>
                  <td>{income.category}</td>
                  <td className="text-green-400 font-semibold">
                    ${income.amount}
                  </td>
                  <td>{income.recurring ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default IncomePage;