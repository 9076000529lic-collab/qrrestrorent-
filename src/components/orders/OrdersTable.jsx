import OrderStatusBadge from "./OrderStatusBadge";
import { useState } from "react";
import OrderDetailsModal from "./OrderDetailsModal";

const orders = [
  {
    id: "#ORD1001",
    table: "T-01",
    customer: "Walk In",
    amount: 850,
    payment: "Paid",
    status: "Preparing",
    time: "12:30 PM",
  },
  {
    id: "#ORD1002",
    table: "T-04",
    customer: "Walk In",
    amount: 420,
    payment: "COD",
    status: "Pending",
    time: "12:40 PM",
  },
  {
    id: "#ORD1003",
    table: "T-08",
    customer: "Walk In",
    amount: 1500,
    payment: "Paid",
    status: "Ready",
    time: "12:55 PM",
  },
];

export default function OrdersTable({ search, status }) { 
  const [selectedOrder, setSelectedOrder] = useState(null);
  const filteredOrders = orders.filter((item) => {
    const searchMatch =
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.table.toLowerCase().includes(search.toLowerCase()) ||
      item.customer.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      status === "" || item.status === status;

    return searchMatch && statusMatch;
  });

  return (
    <div className="bg-white rounded-2xl shadow">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>

              <th className="p-4 text-left">Order</th>
              <th className="text-left">Table</th>
              <th className="text-left">Customer</th>
              <th className="text-left">Amount</th>
              <th className="text-left">Payment</th>
              <th className="text-left">Status</th>
              <th className="text-left">Time</th>
              <th className="text-left">Action</th>

            </tr>

          </thead>

          <tbody>

            {filteredOrders.length > 0 ? (

              filteredOrders.map((order) => (

                <tr
                  key={order.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-4 font-semibold">
                    {order.id}
                  </td>

                  <td>{order.table}</td>

                  <td>{order.customer}</td>

                  <td>₹ {order.amount}</td>

                  <td>{order.payment}</td>

                  <td>
                    <OrderStatusBadge status={order.status} />
                  </td>

                  <td>{order.time}</td>

                  <td>

                    <button
  onClick={() => setSelectedOrder(order)}
  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
>
  View
</button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="8"
                  className="text-center py-8 text-gray-500"
                >
                  No orders found.
                </td>

              </tr>

            )}

          </tbody>

        </table> 
        
        <OrderDetailsModal
  open={selectedOrder !== null}
  order={selectedOrder || {}}
  onClose={() => setSelectedOrder(null)}
/>

      </div>

    </div>
  );
}