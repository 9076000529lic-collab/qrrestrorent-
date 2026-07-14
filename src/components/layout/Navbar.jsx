import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-20 bg-white border-b px-6 flex items-center justify-between">

      <div className="relative w-96">

        <Search
          className="absolute left-3 top-3 text-gray-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Search..."
          className="w-full rounded-xl border pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      <div className="flex items-center gap-5">

        <button className="relative">

          <Bell />

          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500"></span>

        </button>

        <div className="flex items-center gap-3">

          <img
            src="https://i.pravatar.cc/100"
            alt="Profile"
            className="h-10 w-10 rounded-full"
          />

          <div>

            <h3 className="font-semibold">
              Admin
            </h3>

            <p className="text-xs text-gray-500">
              Restaurant Owner
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}