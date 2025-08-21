import { DollarSign, ArrowUpRight, ArrowDownRight, Users } from "lucide-react";

const kpis = [
  { title: "Total Income", value: "$45,800", icon: DollarSign, trend: "+12%", trendColor: "text-green-500" },
  { title: "Total Expenses", value: "$28,300", icon: ArrowDownRight, trend: "-5%", trendColor: "text-red-500" },
  { title: "Net Profit", value: "$17,500", icon: ArrowUpRight, trend: "+8%", trendColor: "text-green-500" },
  { title: "Active Users", value: "3,245", icon: Users },
];

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi, idx) => (
        <div key={idx} className="bg-white dark:bg-neutral-900 shadow rounded-2xl p-5 flex flex-col transition-colors">
          <div className="flex items-center justify-between">
            <h2 className="text-sm text-gray-500 dark:text-gray-400">{kpi.title}</h2>
            <kpi.icon className="text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">{kpi.value}</h1>
          {kpi.trend && (
            <p className={`text-sm flex items-center mt-1 ${kpi.trendColor}`}>
              {kpi.trend}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
