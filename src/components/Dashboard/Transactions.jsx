const transactions = [
  { name: "Starbucks Coffee", amount: "- $12.50", color: "text-red-500" },
  { name: "Salary Credit", amount: "+ $2,500.00", color: "text-green-500" },
  { name: "Netflix Subscription", amount: "- $15.00", color: "text-red-500" },
  { name: "Amazon Purchase", amount: "- $85.99", color: "text-red-500" },
];

export default function Transactions() {
  return (
    <div className="bg-white dark:bg-neutral-900 shadow rounded-2xl p-6 col-span-1 md:col-span-2 lg:col-span-4 transition-colors">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Recent Transactions
      </h3>
      <ul className="space-y-3">
        {transactions.map((tx, idx) => (
          <li
            key={idx}
            className="flex justify-between border-b pb-2 border-gray-200 dark:border-gray-700"
          >
            <span className="text-gray-900 dark:text-gray-200">{tx.name}</span>
            <span className={tx.color}>{tx.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
