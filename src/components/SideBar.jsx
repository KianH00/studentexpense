import { useState } from "react";

import {
  FaWallet,
  FaBars,
  FaTimes,
  FaChartPie,
  FaExchangeAlt,
  FaChartLine
} from "react-icons/fa";

function Sidebar({ setPage }) {
  const [open, setOpen] = useState(false);

  const handleNavigate = (page) => {
    setPage(page);
    setOpen(false); // auto close on mobile after click
  };

  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-50 bg-slate-800 border border-slate-700 p-3 rounded-xl text-white md:hidden"
      >
        <FaBars />
      </button>

      {/* BACKDROP */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-slate-800 border-r border-slate-700 p-6 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">

          <div className="flex items-center gap-3">
            <FaWallet className="text-2xl text-white" />

            <h2 className="text-2xl font-bold text-white">
              UniSpend
            </h2>
          </div>

          {/* CLOSE BUTTON */}
          <button
            onClick={() => setOpen(false)}
            className="text-white text-xl md:hidden"
          >
            <FaTimes />
          </button>

        </div>

        {/* NAVIGATION */}
        <nav className="flex flex-col gap-3">

          <button
            onClick={() => handleNavigate("dashboard")}
            className="flex items-center gap-3 bg-slate-700 hover:bg-slate-600 transition p-3 rounded-xl text-white"
          >
            <FaChartPie />
            Dashboard
          </button>

          <button
            onClick={() => handleNavigate("transactions")}
            className="flex items-center gap-3 hover:bg-slate-700 transition p-3 rounded-xl text-white"
          >
            <FaExchangeAlt />
            Transactions
          </button>

          <button
            onClick={() => handleNavigate("analytics")}
            className="flex items-center gap-3 hover:bg-slate-700 transition p-3 rounded-xl text-white"
          >
            <FaChartLine />
            Analytics
          </button>

        </nav>

      </aside>
    </>
  );
}

export default Sidebar;