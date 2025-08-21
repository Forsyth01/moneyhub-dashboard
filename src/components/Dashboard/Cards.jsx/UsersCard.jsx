import { Users } from "lucide-react";

export default function UsersCard() {
  return (
    <div className="bg-white dark:bg-neutral-900 shadow rounded-2xl p-5 flex flex-col transition-colors">
      <div className="flex items-center justify-between">
        <h2 className="text-sm text-gray-500 dark:text-gray-400">Active Users</h2>
        <Users className="text-purple-600" />
      </div>
      <h1 className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">1,245</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm">This week</p>
    </div>
  );
}
