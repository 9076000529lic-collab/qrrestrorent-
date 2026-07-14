import { useState } from "react";
import OrderTimeline from "./OrderTimeline";
const orderItems = [
  {
    name: "Chicken Biryani",
    qty: 2,
    price: 250,
  },
  {
    name: "Cold Drink",
    qty: 2,
    price: 50,
  },
  {
    name: "Ice Cream",
    qty: 1,
    price: 120,
  },
];

export default function OrderDetailsModal({
  open,
  onClose,
  order,
}) {
  if (!open) return null; 
  const [status, setStatus] = useState(order.status);

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl">

        {/* Header */}

        <div className="flex justify-between items-center border-b p-5">

          <h2 className="text-2xl font-bold">

            Order Details

          </h2>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ×
          </button>

        </div> 
        <OrderTimeline currentStatus={status} />

        {/* Body */}

        <div className="p-6">

          <div className="grid grid-cols-2 gap-5 mb-6">

            <div>

              <p className="text-gray-500">Order ID</p>

              <h3 className="font-bold">{order.id}</h3>

            </div>

            <div>

              <p className="text-gray-500">Table</p>

              <h3 className="font-bold">{order.table}</h3>

            </div>

            <div>

              <p className="text-gray-500">Customer</p>

              <h3 className="font-bold">{order.customer}</h3>

            </div>

            <div>

              <p className="text-gray-500">Payment</p>

              <h3 className="font-bold">{order.payment}</h3>

            </div>

          </div>

          <h3 className="text-lg font-semibold mb-3">

            Ordered Items

          </h3>

          <table className="w-full mb-6">

            <thead>

              <tr className="border-b">

                <th className="text-left py-2">Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>

              </tr>

            </thead>

            <tbody>

              {orderItems.map((item, index) => (

                <tr key={index} className="border-b">

                  <td className="py-3">

                    {item.name}

                  </td>

                  <td className="text-center">

                    {item.qty}

                  </td>

                  <td className="text-center">

                    ₹{item.price}

                  </td>

                  <td className="text-center">

                    ₹{item.qty * item.price}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <div className="space-y-2">

            <div className="flex justify-between">

              <span>Subtotal</span>

              <span>₹720</span>

            </div>

            <div className="flex justify-between">

              <span>GST</span>

              <span>₹36</span>

            </div>

            <div className="flex justify-between font-bold text-xl border-t pt-3">

              <span>Grand Total</span>

              <span>₹756</span>

            </div>

          </div>

        </div>

        {/* Footer */}

       <div className="border-t p-5">

  <div className="flex gap-3 flex-wrap">

    <button
      onClick={() => setStatus("Accepted")}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
    >
      Accept
    </button>

    <button
      onClick={() => setStatus("Preparing")}
      className="bg-orange-500 text-white px-4 py-2 rounded-lg"
    >
      Preparing
    </button>

    <button
      onClick={() => setStatus("Ready")}
      className="bg-green-600 text-white px-4 py-2 rounded-lg"
    >
      Ready
    </button>

    <button
      onClick={() => setStatus("Delivered")}
      className="bg-purple-600 text-white px-4 py-2 rounded-lg"
    >
      Delivered
    </button>

    <button
      onClick={onClose}
      className="ml-auto bg-gray-200 px-5 py-2 rounded-lg"
    >
      Close
    </button>

  </div>

</div>

      </div>

    </div>
  );
}