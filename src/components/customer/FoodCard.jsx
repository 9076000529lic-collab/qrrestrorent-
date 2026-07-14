import { Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import {
  addToCart,
  increaseQty,
  decreaseQty,
} from "../../features/cart/cartSlice";

export default function FoodCard({ food }) { 
    const dispatch = useDispatch();

const item = useSelector((state) =>
  state.cart.items.find((i) => i.id === food.id)
);
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition">

      <img
        src={food.image}
        alt={food.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">

        <div className="flex justify-between">

          <h2 className="font-bold text-lg">
            {food.name}
          </h2>

          <span
            className={`text-sm px-2 py-1 rounded-full ${
              food.type === "Veg"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {food.type}
          </span>

        </div>

        <div className="flex items-center gap-1 mt-2 text-yellow-500">

          <Star size={16} fill="currentColor" />

          <span className="text-sm">
            4.8
          </span>

        </div>

        <div className="flex justify-between items-center mt-4">

          <h3 className="text-xl font-bold">
            ₹{food.price}
          </h3>

          {!item ? (

<button
onClick={() => dispatch(addToCart(food))}
className="bg-blue-600 text-white px-5 py-2 rounded-xl"
>

ADD

</button>

) : (

<div className="flex items-center gap-3">

<button
onClick={() => dispatch(decreaseQty(food.id))}
className="bg-red-500 text-white h-9 w-9 rounded-full"
>

-

</button>

<span className="font-bold">

{item.quantity}

</span>

<button
onClick={() => dispatch(increaseQty(food.id))}
className="bg-green-600 text-white h-9 w-9 rounded-full"
>

+

</button>

</div>

)}

        </div>

      </div>

    </div>
  );
}   