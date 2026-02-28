import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from "recharts";

const Reports = () => {
  // Sample transactions
  const [transactions] = useState([
    { id: 1, type: "Income", amount: 5000, category: "Salary", date: "2026-02-01" },
    { id: 2, type: "Expense", amount: 1200, category: "Rent", date: "2026-02-02" },
    { id: 3, type: "Expense", amount: 400, category: "Food", date: "2026-02-03" },
    { id: 4, type: "Income", amount: 200, category: "Freelance", date: "2026-02-05" },
    { id: 5, type: "Expense", amount: 150, category: "Transport", date: "2026-02-06" },
  ]);

  // Summary totals
  const totalIncome = useMemo(() => transactions.filter(t => t.type === "Income").reduce((sum, t) => sum + t.amount, 0), [transactions]);
  const totalExpense = useMemo(() => transactions.filter(t => t.type === "Expense").reduce((sum, t) => sum + t.amount, 0), [transactions]);
  const netBalance = totalIncome - totalExpense;

  // Expense breakdown by category
  const expenseByCategory = useMemo(() => {
    const categories = {};
    transactions.filter(t => t.type === "Expense").forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  // Income vs Expense over time
  const incomeExpenseOverTime = useMemo(() => {
    const map = {};
    transactions.forEach(t => {
      if (!map[t.date]) map[t.date] = { date: t.date, Income: 0, Expense: 0 };
      map[t.date][t.type] += t.amount;
    });
    return Object.values(map).sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [transactions]);

  const COLORS = ["#982598", "#E491C9", "#F1E9E9", "#15173D"];

  return (
    <div className="h-full w-full p-6 bg-[#15173D] text-[#F1E9E9] flex flex-col gap-6 overflow-x-hidden">

      {/* Summary Cards */}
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

      {/* Charts Section */}
      <div className="flex flex-col lg:flex-row gap-4 flex-1">

        {/* Expense Breakdown Pie */}
        <div className="flex-1 bg-[#1F224F] p-4 rounded-xl border border-[#982598] flex flex-col">
          <h2 className="text-xl font-semibold mb-2">Expense by Category</h2>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={expenseByCategory} dataKey="value" nameKey="name" outerRadius={80} label>
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Income vs Expense Line */}
        <div className="flex-1 bg-[#1F224F] p-4 rounded-xl border border-[#982598] flex flex-col">
          <h2 className="text-xl font-semibold mb-2">Income vs Expense Over Time</h2>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={incomeExpenseOverTime}>
                <XAxis dataKey="date" stroke="#F1E9E9" />
                <YAxis stroke="#F1E9E9" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Income" stroke="#982598" />
                <Line type="monotone" dataKey="Expense" stroke="#E491C9" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Spending Bar Chart */}
      <div className="bg-[#1F224F] p-4 rounded-xl border border-[#982598] flex flex-col">
        <h2 className="text-xl font-semibold mb-2">Top Spending Categories</h2>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={expenseByCategory}>
              <XAxis dataKey="name" stroke="#F1E9E9" />
              <YAxis stroke="#F1E9E9" />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#E491C9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Reports;