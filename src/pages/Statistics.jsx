import CategoryPie from "../components/Statistics/CategoryPie";
import IncomeExpensesLine from "../components/Statistics/IncomeExpensesLine";
import KPICards from "../components/Statistics/KPICards";
import MonthlyRevenueBar from "../components/Statistics/MonthlyRevenueBar";
import TopProductsTable from "../components/Statistics/TopProductsTable";

export default function Statistics() {
  return (
    <div className="p-6 bg-gray-50 dark:bg-[#0A0A0A] min-h-screen transition-colors">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Statistics</h1>
      <KPICards />
      <IncomeExpensesLine />
      <MonthlyRevenueBar />
      <CategoryPie />
      <TopProductsTable />
    </div>
  );
}
