import React from "react";

const StatCard = ({
  title,
  value,
  icon,
  color = "bg-blue-500",
  change = "+0%"
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-5 hover:shadow-lg transition-all duration-300">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 text-sm">

            {title}

          </p>

          <h2 className="text-3xl font-bold mt-2">

            {value}

          </h2>

          <p className="text-green-600 text-sm mt-3">

            {change} from yesterday

          </p>

        </div>

        <div
          className={`h-16 w-16 rounded-2xl flex items-center justify-center text-white ${color}`}
        >

          {icon}

        </div>

      </div>

    </div>
  );
};

export default StatCard;