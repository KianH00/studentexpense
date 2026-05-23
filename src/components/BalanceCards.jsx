import { motion } from "framer-motion";

function BalanceCards({
  balance,
  income,
  expenses
}) {
  const cards = [
    {
      title: "Balance",
      amount: balance
    },
    {
      title: "Income",
      amount: income
    },
    {
      title: "Expenses",
      amount: expenses
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4">

      {cards.map((card, index) => (
        <motion.div
          key={index}
          whileHover={{ y: -5 }}
          className="bg-slate-800 border border-slate-700 rounded-2xl p-5"
        >

          <p className="text-gray-400 text-sm">
            {card.title}
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₱ {card.amount.toLocaleString()}
          </h2>

        </motion.div>
      ))}

    </div>
  );
}

export default BalanceCards;