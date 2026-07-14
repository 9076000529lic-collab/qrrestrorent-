const foods = [

    {
        name:"Chicken Biryani",
        orders:140,
    },

    {
        name:"Veg Pizza",
        orders:120,
    },

    {
        name:"Burger",
        orders:95,
    },

    {
        name:"Cold Coffee",
        orders:82,
    },

];

export default function TopSellingFoods(){

return(

<div className="bg-white rounded-2xl shadow p-6">

<h2 className="text-xl font-semibold mb-6">

Top Selling Foods

</h2>

<div className="space-y-5">

{

foods.map((food,index)=>(

<div
key={index}
className="flex justify-between items-center"
>

<div>

<h3 className="font-semibold">

{food.name}

</h3>

<p className="text-gray-500 text-sm">

{food.orders} Orders

</p>

</div>

<div>

<div className="h-3 w-36 rounded-full bg-gray-200">

<div

className="h-3 rounded-full bg-blue-600"

style={{

width:`${food.orders/1.5}%`

}}

></div>

</div>

</div>

</div>

))

}

</div>

</div>

)

}