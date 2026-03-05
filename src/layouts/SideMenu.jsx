import React from "react";
import { NavLink } from "react-router-dom";

const SideMenu = () => {
  const navItems = [
    { path: "/", label: "Trabajos", icon: "movie" },
    { path: "/about", label: "Sobre mi", icon: "person" },
    { path: "/services", label: "Servicios", icon: "design_services" },
    { path: "/contact", label: "Contacto", icon: "mail" },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 bg-background-light dark:bg-background-dark border-r border-gray-200 dark:border-gray-800 transition-colors duration-200">
      <div className="p-8">
        <h1 className="text-slate-900 dark:text-white text-2xl font-black tracking-[0.25em] uppercase">
          MOONAI STUDIOS
        </h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-primary/10 text-primary shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark hover:text-slate-900 dark:hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`material-symbols-outlined text-2xl ${isActive ? "font-variation-settings-fill" : ""}`}
                >
                  {item.icon}
                </span>
                <span
                  className={`font-semibold tracking-wide ${isActive ? "text-primary" : ""}`}
                >
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-gray-200 dark:border-gray-800">
        <div className="bg-slate-100 dark:bg-surface-dark rounded-xl p-4">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
            Estado
          </p>
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              Disponible para trabajar
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SideMenu;
