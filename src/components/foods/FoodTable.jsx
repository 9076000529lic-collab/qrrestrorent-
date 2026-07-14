import FoodStatusBadge from "./FoodStatusBadge";

export default function FoodTable({ foods }) {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Type</th>
              <th>Bestseller</th>
              <th>Status</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {foods.map((food) => (

              <tr
                key={food.id}
                className="border-t hover:bg-gray-50"
              >

                <td className="p-4">

                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-14 h-14 rounded-lg object-cover"
                  />

                </td>

                <td className="font-semibold">
                  {food.name}
                </td>

                <td>{food.category}</td>

                <td>₹ {food.price}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      food.type === "Veg"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {food.type}
                  </span>

                </td>

                <td>

                  {food.bestseller ? (
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                      ⭐ Bestseller
                    </span>
                  ) : (
                    "-"
                  )}

                </td>

                <td>
                  <FoodStatusBadge available={food.available} />
                </td>

                <td className="space-x-2">

                  <button className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Edit
                  </button>

                  <button className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}