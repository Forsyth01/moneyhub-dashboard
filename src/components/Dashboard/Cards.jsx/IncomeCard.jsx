import { TrendingUp, ArrowUpRight } from "lucide-react";

export default function IncomeCard() {
  return (
    <div className="bg-white dark:bg-neutral-900 shadow rounded-2xl p-5 flex flex-col transition-colors">
      <div className="flex items-center justify-between">
        <h2 className="text-sm text-gray-500 dark:text-gray-400">Income</h2>
        <TrendingUp className="text-green-600" />
      </div>
      <h1 className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">$8,900.00</h1>
      <p className="text-green-500 text-sm flex items-center mt-1">
        <ArrowUpRight size={16} className="mr-1" /> +5.4%
      </p>
    </div>
  );
}
