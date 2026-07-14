import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  ShoppingCart,
  UtensilsCrossed,
  TableProperties,
  FolderTree,
  ChefHat,
  Wallet,
  BarChart3,
  Settings,
  LogOut
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Orders",
    path: "/orders",
    icon: ShoppingCart,
  },
  {
    title: "Categories",
    path: "/categories",
    icon: FolderTree,
  },
  {
    title: "Food Menu",
    path: "/foods",
    icon: UtensilsCrossed,
  },
  {
    title: "Tables",
    path: "/tables",
    icon: TableProperties,
  },
  {
    title: "Kitchen",
    path: "/kitchen",
    icon: ChefHat,
  },
  {
    title: "Payments",
    path: "/payments",
    icon: Wallet,
  },
  {
    title: "Reports",
    path: "/reports",
    icon: BarChart3,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white border-r shadow-sm flex flex-col">

      <div className="h-20 flex items-center justify-center border-b">

        <h1 className="text-3xl font-bold text-blue-600">

          QRDine

        </h1>

      </div>

      <div className="flex-1 py-5">

        {menu.map((item) => {

          const Icon = item.icon;

          return (

            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `mx-3 mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-slate-100"
                }`
              }
            >

              <Icon size={20} />

              <span>{item.title}</span>

            </NavLink>

          );

        })}

      </div>

      <div className="border-t p-4">

        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-500 hover:bg-red-50">

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </aside>
  );
}