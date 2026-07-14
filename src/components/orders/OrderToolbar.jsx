import { Search } from "lucide-react";

export default function OrderToolbar({
  search,
  setSearch,
  status,
  setStatus,
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 mb-6">

      <div className="flex flex-col lg:flex-row gap-4 justify-between">

        <div className="relative w-full lg:w-96">

          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search Order..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className="w-full border rounded-xl pl-10 pr-4 py-3"
          />

        </div>

        <div className="flex gap-3">

          <select
            value={status}
            onChange={(e)=>setStatus(e.target.value)}
            className="border rounded-xl px-4"
          >

            <option value="">All Status</option>
            <option>Pending</option>
            <option>Accepted</option>
            <option>Preparing</option>
            <option>Ready</option>
            <option>Completed</option>

          </select>

          <button className="bg-blue-600 text-white px-5 rounded-xl">

            + New Order

          </button>

        </div>

      </div>

    </div>
  );
}