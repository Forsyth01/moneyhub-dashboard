export function Badge({ className = "", children }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-gray-200 text-gray-700 dark:bg-neutral-700 dark:text-gray-200 ${className}`}
    >
      {children}
    </span>
  );
}
