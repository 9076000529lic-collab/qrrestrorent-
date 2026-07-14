import { useDispatch } from "react-redux";

import {
  increaseQty,
  decreaseQty,
} from "../../features/cart/cartSlice";

export default function CartItem({ item }) {

  const dispatch = useDispatch();

  return (

    <div className="flex items-center justify-between py-4 border-b">

      <div>

        <h3 className="font-semibold">

          {item.name}

        </h3>

        <p className="text-gray-500">

          ₹{item.price}

        </p>

      </div>

      <div className="flex items-center gap-3">

        <button
          onClick={() => dispatch(decreaseQty(item.id))}
          className="bg-red-500 text-white w-8 h-8 rounded-full"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => dispatch(increaseQty(item.id))}
          className="bg-green-600 text-white w-8 h-8 rounded-full"
        >
          +
        </button>

      </div>

    </div>

  );

}