import { useState } from "react";

export default function AddFoodModal({
  open,
  onClose,
  setFoods,
}) {

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    type: "Veg",
    image: "",
    bestseller: false,
    available: true,
  });

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const saveFood = () => {

    if (!form.name || !form.category || !form.price) return;

    setFoods((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...form,
        price: Number(form.price),
        image: form.image || "https://picsum.photos/80",
      },
    ]);

    onClose();
  };

  return (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl p-6 w-full max-w-lg">

        <h2 className="text-2xl font-bold mb-6">
          Add Food
        </h2>

        <div className="grid gap-4">

          <input
            name="name"
            placeholder="Food Name"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            name="category"
            placeholder="Category"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            name="image"
            placeholder="Image URL"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <select
            name="type"
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option>Veg</option>
            <option>Non Veg</option>
          </select>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="bestseller"
              onChange={handleChange}
            />
            Bestseller
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="available"
              defaultChecked
              onChange={handleChange}
            />
            Available
          </label>

        </div>

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gray-200"
          >
            Cancel
          </button>

          <button
            onClick={saveFood}
            className="px-5 py-2 rounded-xl bg-blue-600 text-white"
          >
            Save Food
          </button>

        </div>

      </div>

    </div>

  );
}