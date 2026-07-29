const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between hover:shadow-xl transition duration-300">

      <div>
        <p className="text-gray-500 text-sm">{title}</p>

        <h2 className="text-3xl font-bold text-slate-800 mt-2">
          {value}
        </h2>
      </div>

      <div
        className="text-white p-4 rounded-full text-3xl"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

    </div>
  );
};

export default StatCard;