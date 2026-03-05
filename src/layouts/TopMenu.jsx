import React from "react";
import { useNavigate } from "react-router-dom";

const TopMenu = ({ onThemeToggle, isDark }) => {
  const navigate = useNavigate();
  return (
    <header className="flex items-center justify-between px-4 md:px-8 py-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 transition-colors duration-200">
      {/* Branding - Visible only on mobile since SideMenu has it for desktop */}
      <div className="md:hidden">
        <h1 className="text-slate-900 dark:text-white text-base md:text-lg font-black tracking-[0.2em] uppercase">
          MOONAI STUDIOS
        </h1>
      </div>

      {/* Search Bar - Hidden on small mobile, visible on desktop/tablet */}
      <div className="hidden sm:flex items-center gap-4 flex-1 md:flex-initial">
        <div className="relative w-full max-w-xs">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
            search
          </span>
          <input
            type="text"
            placeholder="Buscar proyectos..."
            className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-surface-dark border-none rounded-full text-sm focus:ring-2 focus:ring-primary/50 w-full transition-all"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 md:gap-4 ml-auto sm:ml-0">
        <button
          onClick={onThemeToggle}
          className="flex items-center justify-center rounded-full size-10 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-surface-dark transition-colors"
          title="Cambiar Tema"
        >
          <span className="material-symbols-outlined text-2xl">
            {isDark ? "light_mode" : "dark_mode"}
          </span>
        </button>

        <button
          onClick={() => navigate("/contact")}
          className="hidden sm:flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined text-xl">mail</span>
          Contacto
        </button>

        {/* Small mobile search icon if bar is hidden */}
        <button className="sm:hidden flex items-center justify-center rounded-full size-10 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-surface-dark transition-colors">
          <span className="material-symbols-outlined text-2xl">search</span>
        </button>
      </div>
    </header>
  );
};

export default TopMenu;
