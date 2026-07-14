const orders = [
  {
    id: "#1001",
    table: "Table 1",
    customer: "Walk-in",
    amount: "₹850",
    status: "Preparing",
  },
  {
    id: "#1002",
    table: "Table 3",
    customer: "Walk-in",
    amount: "₹520",
    status: "Pending",
  },
  {
    id: "#1003",
    table: "Table 5",
    customer: "Walk-in",
    amount: "₹1200",
    status: "Completed",
  },
  {
    id: "#1004",
    table: "Table 8",
    customer: "Walk-in",
    amount: "₹450",
    status: "Preparing",
  },
];

const badge = (status) => {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-700";
    case "Preparing":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-red-100 text-red-700";
  }
};

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-6">

      <h2 className="text-xl font-semibold mb-5">
        Recent Orders
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left py-3">Order</th>
              <th className="text-left py-3">Table</th>
              <th className="text-left py-3">Customer</th>
              <th className="text-left py-3">Amount</th>
              <th className="text-left py-3">Status</th>

            </tr>

          </thead>

          <tbody>

            {orders.map((order) => (

              <tr
                key={order.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="py-4">{order.id}</td>

                <td>{order.table}</td>

                <td>{order.customer}</td>

                <td>{order.amount}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${badge(order.status)}`}
                  >
                    {order.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}