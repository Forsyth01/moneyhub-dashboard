import { useState } from "react";
import { Menu, X, Home, User, ShoppingCart, Search, Bell } from "lucide-react";
import ThemeToggle from "../ThemeToggle";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-700 px-10">
      <div className="containe mx-auto px-4 py-3 flex items-center justify-end">
        {/* Logo */}
       

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 " size={18} />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none  focus:ring-0 "
            />
          </div>

          {/* Add Customers Button */}
          <button className="px-4 py-2 cursor-pointer bg-[#f45e0b] text-white rounded-md hover:bg-[#ed702d] transition-colors">
            Add Customers
          </button>

          {/* Notification Button */}
          <button className="p-2 rounded-full cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 relative">
            <Bell size={20} />
            {/* Example: notification dot */}
            <span className="absolute top-0 right-0 w-2 h-2 bg-[#f45e0b] rounded-full"></span>
          </button>

          {/* Avatar */}
          <img
            src="/forsyth 13.jpg"
            alt="User Avatar"
            className="w-10 h-10 rounded-full border-2 border-gray-300 dark:border-gray-700"
          />

          {/* Dark/Light Toggle */}
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <nav className="flex flex-col p-4 space-y-3 text-gray-700 dark:text-gray-200">
            <a href="/" className="flex items-center gap-2 hover:text-blue-500">
              <Home size={18} /> Home
            </a>
            <a href="/about" className="flex items-center gap-2 hover:text-blue-500">
              <User size={18} /> About
            </a>
            <a href="/shop" className="flex items-center gap-2 hover:text-blue-500">
              <ShoppingCart size={18} /> Shop
            </a>
            {/* Mobile Search */}
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button className="mt-2 px-4 py-2 bg-[#f45e0b] text-white rounded-md hover:bg-[#ed702d]  transition-colors">
              Add Customers
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
