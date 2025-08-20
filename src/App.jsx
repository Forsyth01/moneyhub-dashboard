import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";

export default function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className="relative flex h-screen
                    bg-gray-100 dark:bg-[#0A0A0A]
                    text-gray-900 dark:text-gray-100
                    transition-colors duration-700 ease-in-out"
    >
      {/* Grain Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: "url('/grain.svg')", // put grain.svg in /public
          backgroundSize: "200px 200px",
        }}
      />

      {/* Content Wrapper (so grain doesn't cover content) */}
      <div className="relative z-10 flex w-full">
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6 overflow-auto transition-colors duration-700 ease-in-out">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
