import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import SideMenu from "./SideMenu";
import TopMenu from "./TopMenu";

const MainLayout = () => {
  const [darkMode, setDarkMode] = useState(true);
  const location = useLocation();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className="flex bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-200 min-h-screen">
        {/* Sidebar - Desktop Only */}
        <SideMenu />

        <div className="flex-1 flex flex-col min-h-screen relative">
          {/* Unified Responsive Top Menu */}
          <TopMenu onThemeToggle={toggleDarkMode} isDark={darkMode} />

          {/* Main Content Area */}
          <main className="flex-1 w-full mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12 pb-24 md:pb-12">
            <Outlet />
          </main>

          {/* Bottom Navigation - Mobile Only */}
          <div className="md:hidden">
            <BottomNav />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
