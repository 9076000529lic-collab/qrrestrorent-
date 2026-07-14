import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Orders from "../pages/Orders";
import Categories from "../pages/Categories";
import Foods from "../pages/Foods";
import Tables from "../pages/Tables";
import Kitchen from "../pages/Kitchen";
import Payments from "../pages/Payments";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Menu from "../pages/customer/Menu";
import Checkout from "../pages/customer/Checkout";
import OrderSuccess from "../pages/customer/OrderSuccess";
import TrackOrder from "../pages/customer/TrackOrder";


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/foods" element={<Foods />} />
      <Route path="/tables" element={<Tables />} />
      <Route path="/kitchen" element={<Kitchen />} />
      <Route path="/payments" element={<Payments />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/order-success" element={<OrderSuccess />} />
<Route path="/track-order/:orderId" element={<TrackOrder />} />
      <Route
path="/menu/:tableId"
element={<Menu/>}
/> 
<Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
}