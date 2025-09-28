import React from "react";
import { NavLink } from "react-router-dom";
import { HomeIcon, CodeIcon, ClipboardListIcon, BotIcon, SettingsIcon } from "../constants";

const NavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center px-3 py-2 transition-all duration-200 ${
        isActive
          ? "font-bold text-gray-900"
          : "text-gray-600 hover:text-gray-900"
      }`
    }
  >
    {icon}
    <span className="ml-2">{label}</span>
  </NavLink>
);

const Sidebar: React.FC = () => {
  return (
    <nav className="w-full bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <div className="flex items-center">
          <HomeIcon className="w-6 h-6 text-primary" />
          <span className="ml-2 font-bold text-xl text-gray-900">LeetCoach</span>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-4">
          <NavItem to="/" icon={<HomeIcon className="w-5 h-5" />} label="Dashboard" />
          <NavItem to="/problems" icon={<CodeIcon className="w-5 h-5" />} label="Problems" />
          <NavItem to="/mock-interview" icon={<ClipboardListIcon className="w-5 h-5" />} label="Mock Interview" />
          <NavItem to="/quiz" icon={<ClipboardListIcon className="w-5 h-5" />} label="Quiz" />
          <NavItem to="/settings" icon={<SettingsIcon className="w-5 h-5" />} label="Settings" />
        </div>

        {/* Profile / Avatar */}
        <div className="flex items-center">
          <img
            src="https://picsum.photos/40/40"
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
