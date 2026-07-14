const categories = [
  "All",
  "Rice",
  "Burger",
  "Pizza",
  "Drinks",
];

export default function CategoryList({
  category,
  setCategory,
}) {
  return (
    <div className="flex gap-3 overflow-x-auto mt-4 pb-2">

      {categories.map((item) => (

        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`whitespace-nowrap px-5 py-2 rounded-full transition ${
            category === item
              ? "bg-blue-600 text-white"
              : "bg-white border"
          }`}
        >
          {item}
        </button>

      ))}

    </div>
  );
}