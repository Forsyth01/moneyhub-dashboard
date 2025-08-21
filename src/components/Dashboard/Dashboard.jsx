import BalanceCard from "./Cards.jsx/BalanceCard";
import ExpensesCard from "./Cards.jsx/ExpensesCard";
import IncomeCard from "./Cards.jsx/IncomeCard";
import UsersCard from "./Cards.jsx/UsersCard";
import LineChartCard from "./Charts/LineChartCard";
import PieChartCard from "./Charts/PieChartCard";
import Transactions from "./Transactions";


export default function Dashboard() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-50 dark:bg-[#0A0A0A] min-h-screen transition-colors">
      <BalanceCard />
      <IncomeCard />
      <ExpensesCard />
      <UsersCard />
      <LineChartCard />
      <PieChartCard />
      <Transactions />
    </div>
  );
}
