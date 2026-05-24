import { useEffect, useState } from "react";

import Sidebar from "../components/SideBar";
import BalanceCards from "../components/BalanceCards";
import ExpenseForm from "../components/ExpenseForm";
import TransactionList from "../components/TransactionList";

function Dashboard() {
  // ✅ ADDED: page navigation state
  const [page, setPage] = useState("dashboard");

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((item) => item.id !== id));
  };

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((acc, item) => acc + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income - expenses;

  return (
    <div className="bg-slate-900 min-h-screen text-white">

      {/* ✅ MODIFIED: pass setPage to Sidebar */}
      <Sidebar setPage={setPage} />

      {/* CONTENT */}
      <div className="md:ml-64 p-6 pt-20 md:pt-6">

        <h1 className="text-3xl font-bold mb-6">
          Expense Tracker
        </h1>

        {/* ========================= */}
        {/* ✅ PAGE SWITCHING LOGIC */}
        {/* ========================= */}

        {page === "dashboard" && (
          <>
            <BalanceCards
              balance={balance}
              income={income}
              expenses={expenses}
            />

            <div className="mt-6 flex flex-col xl:flex-row gap-6">

              <div className="flex-1">
                <ExpenseForm addTransaction={addTransaction} />
              </div>

              <div className="flex-1">
                <TransactionList
                  transactions={transactions}
                  deleteTransaction={deleteTransaction}
                />
              </div>

            </div>
          </>
        )}

        {page === "transactions" && (
          <div className="mt-6">
            <TransactionList
              transactions={transactions}
              deleteTransaction={deleteTransaction}
            />
          </div>
        )}

        {page === "analytics" && (
          <div className="mt-6 bg-slate-800 p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4">
              Analytics
            </h2>

            <p>Total Income: ₱{income}</p>
            <p>Total Expenses: ₱{expenses}</p>
            <p>Balance: ₱{balance}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;