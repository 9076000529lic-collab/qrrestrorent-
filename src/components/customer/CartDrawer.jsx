import { useSelector } from "react-redux";
import CartItem from "./CartItem";
import { useNavigate } from "react-router-dom";

export default function CartDrawer({
  open,
  onClose,
}) { 
    const navigate = useNavigate();

  const items = useSelector(state => state.cart.items);

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const gst = subtotal * 0.05;

  const total = subtotal + gst;

  return (

    <div
      className={`fixed inset-0 z-50 transition ${
        open ? "" : "pointer-events-none"
      }`}
    >

      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >

        <div className="p-6 border-b flex justify-between">

          <h2 className="text-2xl font-bold">

            Your Cart

          </h2>

          <button onClick={onClose}>

            ✕

          </button>

        </div>

        <div className="p-5 overflow-y-auto h-[60vh]">

          {items.map(item => (

            <CartItem
              key={item.id}
              item={item}
            />

          ))}

        </div>

        <div className="border-t p-6">

          <div className="flex justify-between">

            <span>Subtotal</span>

            <span>₹{subtotal}</span>

          </div>

          <div className="flex justify-between mt-2">

            <span>GST (5%)</span>

            <span>₹{gst.toFixed(2)}</span>

          </div>

          <div className="flex justify-between mt-4 text-xl font-bold">

            <span>Total</span>

            <span>₹{total.toFixed(2)}</span>

          </div>

          <button
  onClick={() => {
    onClose();
    navigate("/checkout");
  }}
  className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl"
>
  Continue to Checkout
</button>

        </div>

      </div>

    </div>

  );

}