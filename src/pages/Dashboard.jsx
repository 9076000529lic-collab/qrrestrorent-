import Layout from "../components/layout/Layout";
import DashboardStats from "../components/dashboard/DashboardStats";
import RecentOrders from "../components/RecentOrders";
import LiveOrders from "../components/LiveOrders"; 
import SalesChart from "../components/dashboard/SalesChart";
import TopSellingFoods from "../components/dashboard/TopSellingFoods";

export default function Dashboard() {
  return (
    <Layout>

      <div className="mb-6">

        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome back 👋
        </p>

      </div>

      <DashboardStats /> 
      <div className="grid lg:grid-cols-3 gap-6 mt-8">

<div className="lg:col-span-2">

<SalesChart/>

</div>

<div>

<TopSellingFoods/>

</div>

</div>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">

        <div className="lg:col-span-2">

          <RecentOrders />

        </div>

        <div>

          <LiveOrders />

        </div>

      </div>

    </Layout>
  );
}