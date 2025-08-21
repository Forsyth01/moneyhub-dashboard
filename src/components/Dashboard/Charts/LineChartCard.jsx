import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const lineData = [
  { name: "Jan", income: 4000, expense: 2400 },
  { name: "Feb", income: 3000, expense: 1398 },
  { name: "Mar", income: 5000, expense: 2000 },
  { name: "Apr", income: 4780, expense: 2780 },
  { name: "May", income: 5890, expense: 2900 },
  { name: "Jun", income: 6390, expense: 3200 },
];

export default function LineChartCard() {
  return (
    <div className="bg-white dark:bg-neutral-900 shadow rounded-2xl p-6 col-span-1 md:col-span-2 lg:col-span-2 transition-colors">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Income vs Expenses
      </h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={lineData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{ backgroundColor: "#1F2937", border: "none", color: "#fff" }}
          />
          <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={3} />
          <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
