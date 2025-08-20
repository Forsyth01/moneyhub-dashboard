export function Button({ className = "", children, ...props }) {
  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors ${className}`}
    >
      {children}
    </button>
  );
}
