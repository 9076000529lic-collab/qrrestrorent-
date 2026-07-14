import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative mt-4">

      <Search
        size={18}
        className="absolute left-3 top-3 text-gray-400"
      />

      <input 
        placeholder="Search Food..."
        className="w-full rounded-xl border bg-white pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

    </div>
  );
}