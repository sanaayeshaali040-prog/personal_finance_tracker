import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Wallet, ShieldCheck } from "lucide-react";

const Dashboard = () => {
  const [netWorth, setNetWorth] = useState(50000);
  const [cashFlow, setCashFlow] = useState(3000);
  const [budgetActual, setBudgetActual] = useState([
    { month: "Jan", budget: 2000, actual: 2200 },
    { month: "Feb", budget: 2100, actual: 1800 },
    { month: "Mar", budget: 2200, actual: 2000 },
  ]);
  const [expensesByCategory, setExpensesByCategory] = useState([
    { name: "Rent", value: 1200 },
    { name: "Food", value: 500 },
    { name: "Entertainment", value: 300 },
    { name: "Utilities", value: 200 },
  ]);
  const [savingsRate, setSavingsRate] = useState(25);
  const [debtToIncome, setDebtToIncome] = useState(35);
  const COLORS = ["#982598", "#E491C9", "#F1E9E9", "#15173D"];

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCashFlow((prev) => prev + Math.round(Math.random() * 200 - 100));
      setNetWorth((prev) => prev + Math.round(Math.random() * 500 - 200));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#15173D] text-white p-4 flex flex-col gap-6">

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#E491C9] flex flex-col">
          <span className="text-gray-400">Net Worth</span>
          <span className="text-2xl font-bold">${netWorth.toLocaleString()}</span>
        </div>

        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#E491C9] flex flex-col">
          <span className="text-gray-400">Cash Flow</span>
          <span className="text-2xl font-bold flex items-center gap-1">
            {cashFlow >= 0 ? <TrendingUp size={20} className="text-green-500"/> : <TrendingDown size={20} className="text-red-500"/>}
            ${cashFlow.toLocaleString()}
          </span>
        </div>

        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#E491C9] flex flex-col">
          <span className="text-gray-400">Budget vs Actual</span>
          <span className="text-2xl font-bold">{budgetActual.reduce((a,b)=>a+b.actual,0)}</span>
        </div>

        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#E491C9] flex flex-col">
          <span className="text-gray-400">Savings Rate</span>
          <span className="text-2xl font-bold">{savingsRate}%</span>
        </div>

        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#E491C9] flex flex-col">
          <span className="text-gray-400">Debt-to-Income</span>
          <span className="text-2xl font-bold">{debtToIncome}%</span>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* Line Chart: Cash Flow Trend */}
        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#E491C9] h-full flex flex-col">
          <h2 className="text-xl font-semibold mb-2">Monthly Cash Flow</h2>
          <div className="flex-1 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={budgetActual}>
                <XAxis dataKey="month" stroke="#F1E9E9"/>
                <YAxis stroke="#F1E9E9"/>
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="budget" stroke="#E491C9" />
                <Line type="monotone" dataKey="actual" stroke="#982598" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Expense Breakdown */}
        <div className="bg-[#1F224F] p-4 rounded-xl border border-[#E491C9] h-full flex flex-col">
          <h2 className="text-xl font-semibold mb-2">Expense Breakdown</h2>
          <div className="flex-1 h-64 w-full flex justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expensesByCategory}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={80}
                  label
                >
                  {expensesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-[#1F224F] p-4 rounded-xl border border-[#E491C9] w-full flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2"><Wallet /> AI Insights & Alerts</h2>
          <ul className="list-disc list-inside text-gray-400 space-y-1">
            <li>Proactive nudge: You might reach your savings target early!</li>
            <li>Upcoming bills: Rent due in 3 days.</li>
            <li>High spending alert: Entertainment is 30% over budget.</li>
          </ul>
        </div>

        {/* Security Section */}
        <div className="flex-1 flex items-center gap-4">
          <ShieldCheck size={36} className="text-green-500"/>
          <div>
            <p className="text-gray-400">All accounts are synced securely via bank APIs.</p>
            <p className="text-gray-400">Biometric login and 2FA enabled for full protection.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;