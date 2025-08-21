const cards = [
  {
    title: "Total Balance",
    value: "$24,500.00",
    icon: Wallet,
    trend: <ArrowUpRight size={16} />,
    trendValue: "+12% from last month",
    trendColor: "text-green-500",
  },
  {
    title: "Income",
    value: "$8,900.00",
    icon: TrendingUp,
    trend: <ArrowUpRight size={16} />,
    trendValue: "+5.4%",
    trendColor: "text-green-500",
  },
  {
    title: "Expenses",
    value: "$6,320.00",
    icon: ArrowDownRight,
    trend: <ArrowDownRight size={16} />,
    trendValue: "-2.1%",
    trendColor: "text-red-500",
  },
  {
    title: "Active Users",
    value: "1,245",
    icon: Users,
    subText: "This week",
  },
];

const transactions = [
  { name: "Starbucks Coffee", amount: "- $12.50", color: "text-red-500" },
  { name: "Salary Credit", amount: "+ $2,500.00", color: "text-green-500" },
  { name: "Netflix Subscription", amount: "- $15.00", color: "text-red-500" },
  { name: "Amazon Purchase", amount: "- $85.99", color: "text-red-500" },
];
