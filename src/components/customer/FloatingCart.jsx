import { useSelector } from "react-redux";
import { useState } from "react";
import CartDrawer from "./CartDrawer";

export default function FloatingCart() {

  const [open, setOpen] = useState(false);

  const items = useSelector(state => state.cart.items);

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalAmount = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  if (totalItems === 0) return null;

  return (
    <>
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[95%] max-w-md z-40">

        <button
          onClick={() => setOpen(true)}
          className="w-full bg-green-600 text-white rounded-2xl py-4 px-6 shadow-xl flex justify-between"
        >
          <span>🛒 {totalItems} Items</span>

          <span>₹{totalAmount}</span>

          <span>View Cart →</span>
        </button>

      </div>

      <CartDrawer
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}