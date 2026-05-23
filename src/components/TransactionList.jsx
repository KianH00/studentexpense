import { FaTrash } from "react-icons/fa";

function TransactionList({
  transactions,
  deleteTransaction
}) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">

      <h2 className="text-xl font-semibold mb-4">
        Recent Transactions
      </h2>

      <div className="flex flex-col gap-3">

        {transactions.length === 0 ? (
          <p className="text-gray-400">
            No transactions yet.
          </p>
        ) : (
          transactions.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex items-center justify-between"
            >

              <div>
                <p className="font-medium">
                  {item.title}
                </p>

                <span className="text-sm text-gray-400 capitalize">
                  {item.type}
                </span>
              </div>

              <div className="flex items-center gap-4">

                <span
                  className={`font-semibold ${
                    item.type === "income"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {item.type === "income" ? "+" : "-"}
                  ₱ {item.amount}
                </span>

                <button
                  onClick={() =>
                    deleteTransaction(item.id)
                  }
                  className="text-red-400 hover:opacity-70"
                >
                  <FaTrash />
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default TransactionList;