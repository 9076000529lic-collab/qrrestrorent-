import { useSelector } from "react-redux";

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">

        <h1 className="text-3xl font-bold mb-6">
          Checkout
        </h1>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Customer Name"
            className="w-full border rounded-xl p-3"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full border rounded-xl p-3"
          />

          <textarea
            rows="4"
            placeholder="Special Instructions"
            className="w-full border rounded-xl p-3"
          />

        </div>

        <div className="mt-8">

          <h2 className="text-xl font-semibold mb-4">
            Order Summary
          </h2>

          {items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between py-2 border-b"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          <div className="mt-4 space-y-2">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span>₹{gst.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

          </div>

          <button className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl">
            Place Order
          </button>

        </div>

      </div>
    </div>
  );
}