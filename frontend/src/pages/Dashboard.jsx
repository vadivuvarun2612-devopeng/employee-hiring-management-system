import {
  FaUsers,
  FaUserPlus,
  FaCalendarCheck,
  FaBriefcase,
} from "react-icons/fa";

import StatCard from "../components/StatCard";
import EmployeeChart from "../components/EmployeeChart";
import DepartmentChart from "../components/DepartmentChart";

const Dashboard = () => {
  return (
    <div>

      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800">
          HR Dashboard
        </h2>

        <p className="text-gray-500">
          Employee Hiring Analytics Overview
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Total Employees"
          value="245"
          icon={<FaUsers />}
          color="#2563EB"
        />

        <StatCard
          title="New Hires"
          value="38"
          icon={<FaUserPlus />}
          color="#16A34A"
        />

        <StatCard
          title="Interviews Today"
          value="12"
          icon={<FaCalendarCheck />}
          color="#EA580C"
        />

        <StatCard
          title="Open Positions"
          value="15"
          icon={<FaBriefcase />}
          color="#9333EA"
        />

      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        <EmployeeChart />

        <DepartmentChart />

      </div>

    </div>
  );
};

export default Dashboard;