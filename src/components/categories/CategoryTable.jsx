export default function CategoryTable({
  categories,
}) {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-4 text-left">
              Image
            </th>

            <th>Name</th>

            <th>Foods</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {categories.map((item)=>(
            <tr
              key={item.id}
              className="border-t"
            >

              <td className="p-4">

                <img
                  src={item.image}
                  className="w-12 h-12 rounded-lg"
                />

              </td>

              <td>{item.name}</td>

              <td>{item.foods}</td>

              <td>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

                  {item.status}

                </span>

              </td>

              <td>

                <button className="text-blue-600 mr-3">
                  Edit
                </button>

                <button className="text-red-600">
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}