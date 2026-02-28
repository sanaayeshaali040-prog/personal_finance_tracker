import React, { useState, useEffect } from "react";

const LOCAL_STORAGE_KEY = "userBudgets";

const defaultBudgets = [
  { id: 1, category: "Housing", budget: 1200, spent: 1100 },
  { id: 2, category: "Groceries", budget: 500, spent: 420 },
  { id: 3, category: "Transport", budget: 300, spent: 260 },
];

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [newBudget, setNewBudget] = useState("");

  // Load budgets from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      setBudgets(JSON.parse(stored));
    } else {
      setBudgets(defaultBudgets);
    }
  }, []);

  // Save budgets to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(budgets));
  }, [budgets]);

  const totalBudget = budgets.reduce((a, b) => a + Number(b.budget), 0);
  const totalSpent = budgets.reduce((a, b) => a + Number(b.spent), 0);
  const remaining = totalBudget - totalSpent;

  const addCategory = () => {
    if (!newCategory || !newBudget) return;
    const newItem = {
      id: Date.now(),
      category: newCategory,
      budget: Number(newBudget),
      spent: 0,
    };
    setBudgets([...budgets, newItem]);
    setNewCategory("");
    setNewBudget("");
  };

  const deleteCategory = (id) => {
    setBudgets(budgets.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen p-6 bg-[#15173D] text-[#F1E9E9]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Budgets</h1>
          <p className="text-sm text-[#E491C9]">
            Plan and control your monthly spending
          </p>
        </div>

        {/* Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <OverviewCard title="Total Budget" value={`$${totalBudget}`} />
          <OverviewCard title="Total Spent" value={`$${totalSpent}`} />
          <OverviewCard title="Remaining" value={`$${remaining}`} />
        </div>

        {/* Add Category */}
        <div className="bg-[#1F224F] border border-[#982598] rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Add New Category</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addCategory();
            }}
            className="flex flex-col md:flex-row gap-4"
          >
            <input
              type="text"
              placeholder="Category Name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="flex-1 border border-[#982598] rounded-lg p-3 bg-[#15173D] text-[#F1E9E9]"
            />
            <input
              type="number"
              placeholder="Budget Amount"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              className="w-40 border border-[#982598] rounded-lg p-3 bg-[#15173D] text-[#F1E9E9]"
            />
            <button
              type="submit"
              className="bg-[#982598] hover:bg-[#E491C9] text-black px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Add
            </button>
          </form>
        </div>

        {/* Budget List */}
        <div className="bg-[#1F224F] border border-[#982598] rounded-lg">
          <div className="p-5 border-b border-[#982598]">
            <h2 className="text-xl font-semibold">Category Budgets</h2>
          </div>

          <div className="divide-y divide-[#982598]">
            {budgets.map((item) => {
              const percent = Math.min(
                Math.round((item.spent / item.budget) * 100),
                100
              );

              const status =
                percent >= 100
                  ? "Over Budget"
                  : percent >= 80
                  ? "Near Limit"
                  : "On Track";

              const barColor =
                percent >= 100
                  ? "bg-red-500"
                  : percent >= 80
                  ? "bg-[#982598]"
                  : "bg-[#E491C9]";

              return (
                <div
                  key={item.id}
                  className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">{item.category}</h3>
                      <span className="text-xs px-3 py-1 rounded-full bg-[#982598] text-[#F1E9E9]">
                        {status}
                      </span>
                    </div>

                    <div className="w-full bg-[#15173D] rounded-full h-3 mb-2">
                      <div
                        className={`h-3 rounded-full ${barColor}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-sm text-[#E491C9]">
                      <span>${item.spent} spent</span>
                      <span>${item.budget}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteCategory(item.id)}
                    className="text-red-500 font-semibold hover:underline"
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const OverviewCard = ({ title, value }) => (
  <div className="bg-[#1F224F] border border-[#982598] rounded-lg p-6">
    <p className="text-sm text-[#E491C9]">{title}</p>
    <h3 className="text-2xl font-semibold mt-2">{value}</h3>
  </div>
);

export default Budgets;