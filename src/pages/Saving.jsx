import React, { useState } from "react";
import { Plus, Calendar } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Saving = () => {
  const [showForm, setShowForm] = useState(false);
  const [goals, setGoals] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    target: "",
    saved: "",
    targetDate: "",
  });

  // Keep track of add-to-goal inputs
  const [addAmounts, setAddAmounts] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.target) return;
    setGoals([
      ...goals,
      {
        ...formData,
        target: Number(formData.target),
        saved: Number(formData.saved || 0),
      },
    ]);
    setFormData({ name: "", target: "", saved: "", targetDate: "" });
    setShowForm(false);
  };

  // Handle updating the "add amount" input for a specific goal
  const handleAddAmountChange = (index, value) => {
    setAddAmounts({ ...addAmounts, [index]: value });
  };

  // Handle adding amount to a goal
  const addToGoal = (index) => {
    const amount = Number(addAmounts[index]);
    if (isNaN(amount) || amount <= 0) return;

    const updatedGoals = goals.map((goal, i) =>
      i === index ? { ...goal, saved: goal.saved + amount } : goal
    );
    setGoals(updatedGoals);

    // Clear the input
    setAddAmounts({ ...addAmounts, [index]: "" });
  };

  return (
    <div className="p-8 bg-[#15173D] min-h-screen text-white">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Plus /> Savings
        </h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[#982598] rounded-lg hover:bg-[#E491C9] hover:text-[#15173D] transition"
        >
          <Plus size={18} /> Add Goal
        </button>
      </div>

      {/* Add Goal Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-[#1F224F] p-6 rounded-xl border border-[#E491C9] mb-10 grid md:grid-cols-2 gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Goal Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9]"
            required
          />
          <input
            type="number"
            name="target"
            placeholder="Target Amount"
            value={formData.target}
            onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9]"
            required
          />
          <input
            type="number"
            name="saved"
            placeholder="Current Saved (optional)"
            value={formData.saved}
            onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9]"
          />
          <input
            type="date"
            name="targetDate"
            value={formData.targetDate}
            onChange={handleChange}
            className="p-3 rounded-lg bg-[#15173D] border border-[#E491C9]"
          />
          <button
            type="submit"
            className="mt-2 px-6 py-2 bg-[#982598] rounded-lg hover:bg-[#E491C9] hover:text-[#15173D] transition md:col-span-2"
          >
            Save Goal
          </button>
        </form>
      )}

      {/* Goals List */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {goals.length === 0 && (
          <p className="text-gray-400 col-span-2 text-center">
            No savings goals yet. Add one above!
          </p>
        )}
        {goals.map((goal, index) => {
          const progress = Math.min((goal.saved / goal.target) * 100, 100);
          return (
            <div
              key={index}
              className="bg-[#1F224F] p-6 rounded-xl border border-[#E491C9]"
            >
              <h2 className="text-xl font-semibold mb-2">{goal.name}</h2>
              <p>Target: ${goal.target}</p>
              <p>Saved: ${goal.saved}</p>
              {goal.targetDate && <p>Target Date: {goal.targetDate}</p>}

              {/* Progress Bar */}
              <div className="w-full bg-[#15173D] h-4 rounded-full mt-2">
                <div
                  style={{ width: `${progress}%` }}
                  className={`h-4 rounded-full ${
                    progress < 50 ? "bg-red-500" : "bg-green-500"
                  }`}
                />
              </div>

              {/* Add to Goal */}
              <div className="flex gap-2 mt-3">
                <input
                  type="number"
                  min="0"
                  placeholder="Add amount"
                  value={addAmounts[index] || ""}
                  onChange={(e) => handleAddAmountChange(index, e.target.value)}
                  className="p-2 rounded-lg bg-[#15173D] border border-[#E491C9] w-full"
                />
                <button
                  type="button"
                  className="px-4 py-2 bg-[#982598] rounded-lg hover:bg-[#E491C9] hover:text-[#15173D] transition"
                  onClick={() => addToGoal(index)}
                >
                  Add
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="mt-10 bg-[#1F224F] p-6 rounded-xl border border-[#E491C9]">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Calendar /> Savings Overview
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={goals}>
              <XAxis dataKey="name" stroke="#F1E9E9" />
              <YAxis stroke="#F1E9E9" />
              <Tooltip />
              <Legend />
              <Bar dataKey="saved" fill="#982598" name="Saved Amount" />
              <Bar dataKey="target" fill="#E491C9" name="Target Amount" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Saving;