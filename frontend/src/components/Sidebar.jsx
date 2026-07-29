import {
  FaTachometerAlt,
  FaUsers,
  FaUserPlus,
  FaCalendarAlt,
  FaBriefcase,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Sidebar = () => {
  const menuClass = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3 transition-all duration-300 ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-blue-600 hover:text-white"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-slate-900 shadow-lg">

      {/* Logo Section */}
      <div className="flex flex-col items-center py-6 border-b border-slate-700">
        <img
          src={logo}
          alt="Catalyst Crew"
          className="w-16 h-16 object-contain"
        />

        <h2 className="mt-3 text-xl font-bold text-white">
          Catalyst Crew
        </h2>

        <p className="text-sm text-gray-400">
          Employee Hiring Portal
        </p>
      </div>

      {/* Navigation Menu */}
      <nav className="mt-6 flex flex-col">

        <NavLink to="/" end className={menuClass}>
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/employees" className={menuClass}>
          <FaUsers />
          <span>Employees</span>
        </NavLink>

        <NavLink to="/add-employee" className={menuClass}>
          <FaUserPlus />
          <span>Add Employee</span>
        </NavLink>

        <NavLink to="/interviews" className={menuClass}>
          <FaCalendarAlt />
          <span>Interviews</span>
        </NavLink>

        <NavLink to="/jobs" className={menuClass}>
          <FaBriefcase />
          <span>Jobs</span>
        </NavLink>

        <NavLink to="/reports" className={menuClass}>
          <FaChartBar />
          <span>Reports</span>
        </NavLink>

        <NavLink to="/settings" className={menuClass}>
          <FaCog />
          <span>Settings</span>
        </NavLink>

      </nav>
    </aside>
  );
};

export default Sidebar;