import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

const pieData = [
  { name: "Food", value: 400 },
  { name: "Bills", value: 300 },
  { name: "Shopping", value: 300 },
  { name: "Entertainment", value: 200 },
];
const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ef4444"];

export default function PieChartCard() {
  return (
    <div className="bg-white dark:bg-neutral-900 shadow rounded-2xl p-6 col-span-1 md:col-span-2 lg:col-span-2 transition-colors">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Spending Categories
      </h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: "#f45e0b", borderRadius: "9999px", border: "none", fontSize: "12px", color: "#fff" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
