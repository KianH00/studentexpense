import { useState } from "react";

function ExpenseForm({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount) return;

    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type
    };

    addTransaction(newTransaction);

    setTitle("");
    setAmount("");
    setType("expense");
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">

      <h2 className="text-xl font-semibold mb-4">
        Add Transaction
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-xl p-3 outline-none"
        >
          <option value="expense">
            Expense
          </option>

          <option value="income">
            Income
          </option>
        </select>

        <button
          type="submit"
          className="bg-white text-black font-medium py-3 rounded-xl hover:opacity-80 transition"
        >
          Add Transaction
        </button>

      </form>

    </div>
  );
}

export default ExpenseForm;