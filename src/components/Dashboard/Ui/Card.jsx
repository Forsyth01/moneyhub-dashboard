export function Card({ className = "", children }) {
  return (
    <div
      className={`bg-white dark:bg-neutral-900 shadow-md rounded-2xl border border-gray-200 dark:border-neutral-800 p-4 ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children }) {
  return <div className={`mb-3 ${className}`}>{children}</div>;
}

export function CardTitle({ className = "", children }) {
  return (
    <h2 className={`text-lg font-semibold text-gray-900 dark:text-gray-100 ${className}`}>
      {children}
    </h2>
  );
}

export function CardContent({ className = "", children }) {
  return <div className={`space-y-2 ${className}`}>{children}</div>;
}