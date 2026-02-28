import React, { useState, useMemo } from "react";

const Transactions = () => {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      type: "Income",
      amount: 5000,
      category: "Salary",
      date: "2026-02-01",
      note: "Monthly salary",
    },
    {
      id: 2,
      type: "Expense",
      amount: 1200,
      category: "Rent",
      date: "2026-02-02",
      note: "House rent",
    },
  ]);

  const [form, setForm] = useState({
    type: "Expense",
    amount: "",
    category: "",
    date: "",
    note: "",
  });

  const [filterType, setFilterType] = useState("All");
  const [search, setSearch] = useState("");

  const addTransaction = (e) => {
    e.preventDefault();
    if (!form.amount || !form.category || !form.date) return;

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
    };

    setTransactions([newTransaction, ...transactions]);
    setForm({ type: "Expense", amount: "", category: "", date: "", note: "" });
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesType = filterType === "All" || t.type === filterType;
      const matchesSearch = t.note
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [transactions, filterType, search]);

  const totalIncome = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;

  return (
    <div className="h-full w-full p-6 bg-[#15173D] text-[#F1E9E9] flex flex-col gap-6 overflow-x-hidden">

      {/* Summary Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#982598]">
          <h2 className="text-lg">Total Income</h2>
          <p className="text-2xl font-bold text-[#E491C9]">${totalIncome}</p>
        </div>
        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#982598]">
          <h2 className="text-lg">Total Expense</h2>
          <p className="text-2xl font-bold text-[#E491C9]">${totalExpense}</p>
        </div>
        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#982598]">
          <h2 className="text-lg">Net Balance</h2>
          <p className="text-2xl font-bold text-[#E491C9]">${netBalance}</p>
        </div>
      </div>

      {/* Add Transaction Form */}
      <form
        onSubmit={addTransaction}
        className="bg-[#1F224F] p-4 rounded-xl border border-[#982598] grid grid-cols-1 md:grid-cols-5 gap-4"
      >
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="p-2 rounded bg-[#15173D] text-[#F1E9E9] border border-[#E491C9]"
        >
          <option>Income</option>
          <option>Expense</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className="p-2 rounded bg-[#15173D] text-[#F1E9E9] border border-[#E491C9]"
        />

        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="p-2 rounded bg-[#15173D] text-[#F1E9E9] border border-[#E491C9]"
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="p-2 rounded bg-[#15173D] text-[#F1E9E9] border border-[#E491C9]"
        />

        <button className="bg-[#982598] hover:bg-[#E491C9] p-2 rounded font-semibold">
          Add
        </button>
      </form>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="p-2 rounded bg-[#1F224F] text-[#F1E9E9] border border-[#E491C9] w-full md:w-48"
        >
          <option value="All">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        <input
          type="text"
          placeholder="Search by note..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 rounded bg-[#1F224F] text-[#F1E9E9] border border-[#E491C9] w-full md:w-64"
        />
      </div>

      {/* Transactions Table */}
      <div className="flex-1 overflow-auto bg-[#1F224F] rounded-xl border border-[#982598]">
        <table className="w-full text-left">
          <thead className="bg-[#982598] sticky top-0 text-[#F1E9E9]">
            <tr>
              <th className="p-3">Type</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Category</th>
              <th className="p-3">Date</th>
              <th className="p-3">Note</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr
                key={t.id}
                className="border-b border-[#15173D] hover:bg-[#15173D]"
              >
                <td className="p-3">{t.type}</td>
                <td className="p-3">${t.amount}</td>
                <td className="p-3">{t.category}</td>
                <td className="p-3">{t.date}</td>
                <td className="p-3">{t.note}</td>
                <td className="p-3">
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="bg-[#E491C9] hover:bg-[#982598] px-3 py-1 rounded text-black font-semibold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-6 text-[#E491C9]">
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;