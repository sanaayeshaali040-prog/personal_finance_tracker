import React from "react";
import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets";
import Reports from "./pages/Reports";
import Income from "./pages/IncomePage";
import Expenses from "./pages/Expenses";
import Saving from "./pages/Saving";
const App = () => {
  return (
    <Routes>
      {" "}
      <Route path="/" element={<Dashboard />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/budgets" element={<Budgets />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/income" element={<Income />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/saving" element={<Saving />} />
    </Routes>
  );
};
export default App;
