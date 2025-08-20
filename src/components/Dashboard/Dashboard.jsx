
import { Calendar, TrendingUp, CreditCard, Clock } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "./Ui/Card";
import { Badge } from "./Ui/Badge";

const salesData = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 800 },
  { name: "Mar", sales: 600 },
  { name: "Apr", sales: 1200 },
  { name: "May", sales: 900 },
  { name: "Jun", sales: 1400 },
];

const revenueData = [
  { name: "Mon", revenue: 300 },
  { name: "Tue", revenue: 500 },
  { name: "Wed", revenue: 200 },
  { name: "Thu", revenue: 800 },
  { name: "Fri", revenue: 600 },
  { name: "Sat", revenue: 1000 },
  { name: "Sun", revenue: 400 },
];

const transactions = [
  { id: 1, title: "Payment from John Doe", amount: "+$250.00", time: "2h ago" },
  { id: 2, title: "Refund to Sarah Smith", amount: "-$100.00", time: "5h ago" },
  { id: 3, title: "Invoice #INV-2025", amount: "+$1,200.00", time: "1d ago" },
];

export default function Dashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* 📅 Calendar */}
      <Card className="col-span-1 lg:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
          </CardTitle>
        </CardHeader>
        <CardContent>
           <img src="/forsyth09.jpg" alt="" className="object-cover w-full h-70" />
        </CardContent>
      </Card>


      {/* 📈 Sales Chart */}
      <Card className="col-span-1 lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Sales Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#f45e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 💳 Transactions */}
      <Card className="col-span-1 lg:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Recent Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {transactions.map((tx) => (
              <li key={tx.id} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{tx.title}</p>
                  <p className="text-sm text-gray-500">{tx.time}</p>
                </div>
                <Badge
                  variant={tx.amount.startsWith("+") ? "default" : "destructive"}
                >
                  {tx.amount}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* 📊 Revenue Bar Chart */}
      <Card className="col-span-1 lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Weekly Revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#f45e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
