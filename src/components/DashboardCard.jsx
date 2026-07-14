import React from "react";

const DashboardCard = ({
  title,
  value,
  color = "bg-blue-600",
  icon,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition-all duration-300">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

        </div>

        <div
          className={`${color} h-14 w-14 rounded-xl flex items-center justify-center text-white`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
};

export default DashboardCard;