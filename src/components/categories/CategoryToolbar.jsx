import { Search } from "lucide-react";

export default function CategoryToolbar({
  search,
  setSearch,
  onAdd,
}) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow mb-6">

      <div className="flex justify-between">

        <div className="relative w-80">

          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />

          <input
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            placeholder="Search Category..."
            className="w-full border rounded-xl py-3 pl-10"
          />

        </div>

        <button
          onClick={onAdd}
          className="bg-blue-600 text-white px-5 rounded-xl"
        >
          + Add Category
        </button>

      </div>

    </div>
  );
}