import React from "react";
import { NavLink } from "react-router-dom";

export default function BottomNav() {
  const navItems = [
    { id: "", label: "Work", icon: "movie" },
    { id: "about", label: "About", icon: "person" },
    { id: "services", label: "Services", icon: "design_services" },
    { id: "contact", label: "Contact", icon: "mail" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-gray-200 dark:border-gray-800 bg-background-light/95 dark:bg-surface-dark/95 backdrop-blur-lg px-2 pb-safe pt-2 z-50">
      <div className="flex items-center justify-around pb-2">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={`/${item.id}`}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-end gap-1 group transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-slate-500 dark:text-slate-400 hover:text-primary"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={`flex h-8 w-12 items-center justify-center rounded-2xl transition-colors ${
                    isActive ? "bg-primary/20" : "group-hover:bg-primary/10"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-2xl ${isActive ? "font-variation-settings-fill" : ""}`}
                  >
                    {item.icon}
                  </span>
                </div>
                <p
                  className={`text-xs leading-normal tracking-wide ${
                    isActive ? "font-bold" : "font-medium"
                  }`}
                >
                  {item.label}
                </p>
              </>
            )}
          </NavLink>
        ))}
      </div>
      {/* Safe Area Spacer for iOS Home Indicator */}
      <div className="h-4 w-full"></div>
    </nav>
  );
}
