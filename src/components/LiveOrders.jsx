const liveOrders = [
  {
    table: 2,
    items: 3,
    status: "Preparing",
  },
  {
    table: 4,
    items: 2,
    status: "Pending",
  },
  {
    table: 7,
    items: 5,
    status: "Cooking",
  },
];

export default function LiveOrders() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="text-xl font-semibold mb-4">
        Live Orders
      </h2>

      <div className="space-y-4">

        {liveOrders.map((item, index) => (

          <div
            key={index}
            className="flex justify-between items-center border rounded-xl p-4 hover:bg-gray-50"
          >

            <div>

              <h3 className="font-semibold">
                Table {item.table}
              </h3>

              <p className="text-gray-500 text-sm">
                {item.items} Items
              </p>

            </div>

            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              {item.status}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}