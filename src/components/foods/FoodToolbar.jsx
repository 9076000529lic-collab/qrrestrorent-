import { Search } from "lucide-react";

export default function FoodToolbar({
    search,
    setSearch,
    onAdd
}){

return(

<div className="bg-white rounded-2xl shadow p-5 mb-6">

<div className="flex justify-between">

<div className="relative w-80">

<Search
size={18}
className="absolute left-3 top-3 text-gray-400"
/>

<input

value={search}

onChange={(e)=>setSearch(e.target.value)}

placeholder="Search Food..."

className="w-full border rounded-xl py-3 pl-10"

/>

</div>

<button

onClick={onAdd}

className="bg-blue-600 text-white px-5 rounded-xl"

>

+ Add Food

</button>

</div>

</div>

)

}