export function Progress({ value = 0 }) {
  return (
    <div className="w-full h-2 bg-gray-200 dark:bg-neutral-800 rounded-full overflow-hidden">
      <div
        className="h-full bg-blue-600 transition-all"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
}
