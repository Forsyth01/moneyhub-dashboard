import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  BarChart2,
  Users,
  Package,
  MessageSquare,
  CreditCard,
  Settings,
  Shield,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function Sidebar() {
  const { oppositeTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [activeSub, setActiveSub] = useState(null); // for '#' fallback cases
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  // Track window resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Persist sidebar state
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("sidebar-open", isOpen);
    }
  }, [isOpen]);

  const isSmallScreen = windowWidth < 768;

  return (
    <div
      className={`
        h-screen flex flex-col transition-all duration-300 ease-in-out
        ${isOpen ? "w-64" : "w-20"}
        ${oppositeTheme === "light" ? "bg-gray-200 text-gray-900" : "bg-[#0A0A0A] text-gray-100"}
        bg-grain
        ${isSmallScreen ? "hidden" : "block"}
      `}
    >
      {/* Scrollable content with hidden scrollbar */}
      <div className="flex-1 overflow-y-auto p-4 pt-6 custom-scroll">
        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle sidebar"
          className={`mb-6 p-2 rounded-md transition-colors duration-300 
            hover:bg-gray-700 dark:hover:bg-gray-300 ${isOpen ? "self-end" : "self-center"}`}
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>

        {/* Menu Section */}
        <div className="space-y-2">
          <SectionTitle text="Menu" isOpen={isOpen} />

          <SidebarLink to="/" icon={<Home size={20} />} text="Overview" isOpen={isOpen} />
          <SidebarLink to="/statistics" icon={<BarChart2 size={20} />} text="Statistics" isOpen={isOpen} />
          <SidebarLink to="/customers" icon={<Users size={20} />} text="Customers" isOpen={isOpen} />

          {/* Product dropdown */}
          <div>
            <button
              onClick={() => setProductOpen(!productOpen)}
              className={`flex items-center p-2 w-full rounded-md transition-all duration-300
                hover:bg-gray-700 dark:hover:bg-gray-300 cursor-pointer`}
            >
              <Package size={20} />
              {isOpen && (
                <span className="ml-3 flex-1 flex justify-between items-center">
                  Product
                  <ChevronDown
                    className={`transition-transform ${productOpen ? "rotate-180" : ""}`}
                    size={16}
                  />
                </span>
              )}
            </button>

            {productOpen && isOpen && (
              <div className="ml-9 flex flex-col space-y-1 mt-2 mb-2">
                {/* Real links; keep '#' fallback if you change them later */}
                <SidebarSubLink
                  to="/products/list"
                  text="Product List"
                  active={activeSub === "list"}
                  onClick={() => setActiveSub("list")}
                />
                <SidebarSubLink
                  to="/products/add"
                  text="Add Product"
                  active={activeSub === "add"}
                  onClick={() => setActiveSub("add")}
                />
              </div>
            )}
          </div>

          <SidebarLink to="/messages" icon={<MessageSquare size={20} />} text="Messages" isOpen={isOpen} />
          <SidebarLink to="/transactions" icon={<CreditCard size={20} />} text="Transactions" isOpen={isOpen} />
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 dark:border-gray-300 my-4" />

        {/* General Section */}
        <div className="space-y-2">
          <SectionTitle text="General" isOpen={isOpen} />
          <SidebarLink to="/settings" icon={<Settings size={20} />} text="Settings" isOpen={isOpen} />
          <SidebarLink to="/security" icon={<Shield size={20} />} text="Security" isOpen={isOpen} />
        </div>
      </div>

      {/* Footer fixed at bottom */}
      <div
        className={`flex items-center p-4 border-t border-gray-700 dark:border-gray-300
          hover:bg-gray-700 dark:hover:bg-gray-300 transition-all duration-300`}
      >
        <img
          src="/forsyth 13.jpg"
          alt="User"
          className="w-10 h-10 rounded-full"
        />
        {isOpen && (
          <div className="ml-3">
            <p className="text-sm font-medium">Forsyth</p>
            <p className="text-xs text-gray-400">forsyth01dev@gmail.com</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SidebarLink({ to = "#", icon, text, isOpen }) {
  return (
    <NavLink
      to={to || "#"}
      end
      className={({ isActive }) =>
        `flex items-center p-2 rounded-md transition-all duration-300 cursor-pointer
        ${
          isActive
            ? "bg-[#f45e0b] text-white dark:bg-[#f45e0b] dark:text-gray-200"
            : "hover:bg-gray-700 text-gray-100 dark:hover:bg-gray-300 dark:text-gray-900"
        }`
      }
      title={text}
    >
      {icon && <div className="flex-shrink-0">{icon}</div>}
      {isOpen && <span className="ml-3 truncate">{text}</span>}
    </NavLink>
  );
}

/* Sub Link (Product dropdown) — link with '#' fallback and manual active support */
function SidebarSubLink({ to = "#", text, active, onClick }) {
  return (
    <NavLink
      to={to || "#"}
      end
      onClick={(e) => {
        // If it's a placeholder '#', don't navigate, just mark active
        if (!to || to === "#") e.preventDefault();
        if (onClick) onClick();
      }}
      className={({ isActive }) =>
        `text-sm py-1 transition-colors duration-300
        ${
          isActive || active
            ? "text-[#f45e0b] font-medium"
            : "text-gray-400 hover:text-gray-500"
        }`
      }
      title={text}
    >
      {text}
    </NavLink>
  );
}

function SectionTitle({ text, isOpen }) {
  return isOpen && (
    <p className="px-2 text-xs uppercase tracking-wider text-gray-400">{text}</p>
  );
}
