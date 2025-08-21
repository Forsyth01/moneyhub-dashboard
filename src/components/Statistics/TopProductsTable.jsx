const topProducts = [
  { name: "iPhone 15", sales: "$12,300" },
  { name: "MacBook Pro", sales: "$8,450" },
  { name: "AirPods", sales: "$3,200" },
  { name: "Apple Watch", sales: "$1,800" },
];

export default function TopProductsTable() {
  return (
    <div className="bg-white dark:bg-neutral-900 shadow rounded-2xl p-6 mt-6 transition-colors">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Top Products</h3>
      <table className="w-full text-left">
        <thead>
          <tr>
            <th className="pb-2 text-gray-500 dark:text-gray-400">Product</th>
            <th className="pb-2 text-gray-500 dark:text-gray-400">Sales</th>
          </tr>
        </thead>
        <tbody>
          {topProducts.map((item, idx) => (
            <tr key={idx} className="border-b border-gray-200 dark:border-gray-700">
              <td className="py-2 text-gray-900 dark:text-gray-200">{item.name}</td>
              <td className="py-2 text-gray-900 dark:text-gray-200">{item.sales}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
