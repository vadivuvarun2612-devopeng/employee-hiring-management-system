import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

      {/* Left Section */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Employee Hiring Portal
        </h1>
        <p className="text-gray-500">
          Welcome back, Admin 👋
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Search Box */}
        <div className="relative hidden md:block">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Notification */}
        <button className="text-2xl text-gray-600 hover:text-blue-600">
          <FaBell />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3">

          <FaUserCircle
            size={45}
            className="text-blue-600"
          />

          <div>
            <h3 className="font-semibold text-slate-700">
              Admin
            </h3>

            <p className="text-sm text-gray-500">
              admin@catalystcrew.com
            </p>
          </div>

        </div>

      </div>
    </header>
  );
};

export default Header;