import {
  ShoppingBag,
  IndianRupee,
  Clock3,
  TableProperties,
} from "lucide-react";

import StatCard from "./StatCard";

export default function DashboardStats() {
  return (

    <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-6 mt-8">

      <StatCard
        title="Today's Orders"
        value="42"
        change="+15%"
        color="bg-blue-600"
        icon={<ShoppingBag size={28} />}
      />

      <StatCard
        title="Revenue"
        value="₹18,500"
        change="+12%"
        color="bg-green-600"
        icon={<IndianRupee size={28} />}
      />

      <StatCard
        title="Pending Orders"
        value="08"
        change="+5%"
        color="bg-orange-500"
        icon={<Clock3 size={28} />}
      />

      <StatCard
        title="Tables"
        value="10"
        change="100%"
        color="bg-purple-600"
        icon={<TableProperties size={28} />}
      />

    </div>

  );
}