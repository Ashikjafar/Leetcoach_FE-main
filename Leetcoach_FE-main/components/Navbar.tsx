import React from "react";
import { NavLink } from "react-router-dom";
import { HomeIcon, CodeIcon, ClipboardListIcon, BotIcon, SettingsIcon, MenuIcon } from "../constants";

interface NavbarProps {
  onMenuClick: () => void;
}

const NavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center px-3 py-2 rounded-md transition-colors duration-200 ${
        isActive ? "font-bold text-gray-900" : "text-gray-600 hover:text-gray-900"
      }`
    }
  >
    {icon}
    <span className="ml-2">{label}</span>
  </NavLink>
);

const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-30">
      <div className="bg-white/90 backdrop-blur-lg border-b border-border/10 flex justify-center">
        <div className="max-w-4xl w-full flex items-center h-16 px-4 md:px-6">
          {/* Hamburger menu for mobile */}
          <button onClick={onMenuClick} className="p-2 text-gray-500 rounded-md md:hidden">
            <MenuIcon className="w-6 h-6" />
          </button>

          {/* Navigation links centered */}
          <nav className="hidden md:flex flex-1 justify-center space-x-6">
            <NavItem to="/" icon={<HomeIcon className="w-5 h-5" />} label="Dashboard" />
            <NavItem to="/problems" icon={<CodeIcon className="w-5 h-5" />} label="Problems" />
            <NavItem to="/mock-interview" icon={<ClipboardListIcon className="w-5 h-5" />} label="Mock Interview" />
            <NavItem to="/quiz" icon={<ClipboardListIcon className="w-5 h-5" />} label="Quiz" />
            <NavItem to="/playground" icon={<CodeIcon className="w-5 h-5" />} label="Playground" />
            <NavItem to="/settings" icon={<SettingsIcon className="w-5 h-5" />} label="Settings" />
          </nav>

          {/* Profile/avatar on right */}
          <div className="flex items-center space-x-4 ml-auto">
            <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
