import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  BarChart3,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Landmark,
} from "lucide-react";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(false);

  const active =
    "flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E491C9] bg-[#982598] text-white transition-all duration-200";

  const inActive =
    "flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E491C9] text-[#F1E9E9] hover:bg-[#E491C9] hover:text-[#15173D] transition-all duration-200";

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-[#15173D] shadow-md">
      
      {/* Left Navigation */}
      <nav className="flex gap-6 items-center">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? active : inActive)}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) => (isActive ? active : inActive)}
        >
          <Receipt size={20} />
          Transactions
        </NavLink>

        <NavLink
          to="/budgets"
          className={({ isActive }) => (isActive ? active : inActive)}
        >
          <Wallet size={20} />
          Budgets
        </NavLink>

        <NavLink
          to="/reports"
          className={({ isActive }) => (isActive ? active : inActive)}
        >
          <BarChart3 size={20} />
          Reports
        </NavLink>
      </nav>

      {/* Right Side Dropdown */}
      <div className="relative">
        <button
          onClick={() => setOpenDropdown(!openDropdown)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#982598] text-white hover:bg-[#E491C9] hover:text-[#15173D] transition-all duration-200"
        >
          Manage
          <ChevronDown size={18} />
        </button>

        {openDropdown && (
          <div className="absolute right-0 mt-3 w-52 bg-[#F1E9E9] rounded-xl shadow-xl py-2 border border-[#E491C9]">
            
            <NavLink
              to="/income"
              onClick={() => setOpenDropdown(false)}
              className="flex items-center gap-2 px-4 py-2 text-[#15173D] hover:bg-[#E491C9] rounded-md transition"
            >
              <TrendingUp size={18} />
              Income
            </NavLink>

            <NavLink
              to="/expenses"
              onClick={() => setOpenDropdown(false)}
              className="flex items-center gap-2 px-4 py-2 text-[#15173D] hover:bg-[#E491C9] rounded-md transition"
            >
              <TrendingDown size={18} />
              Expenses
            </NavLink>

            <NavLink
              to="/saving"
              onClick={() => setOpenDropdown(false)}
              className="flex items-center gap-2 px-4 py-2 text-[#15173D] hover:bg-[#E491C9] rounded-md transition"
            >
              <Landmark size={18} />
              Saving
            </NavLink>

          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;