import { useState } from "react";
import { useParams } from "react-router-dom";

import SearchBar from "../../components/customer/SearchBar";
import CategoryList from "../../components/customer/CategoryList";
import FoodCard from "../../components/customer/FoodCard";
import FloatingCart from "../../components/customer/FloatingCart";

import foods from "../../data/foods";

export default function Menu() {

  const { tableId } = useParams();

  const [category, setCategory] = useState("All");

  const filteredFoods =
    category === "All"
      ? foods
      : foods.filter((item) => item.category === category);

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="sticky top-0 bg-white shadow z-20">

        <div className="max-w-7xl mx-auto p-4">

          <h1 className="text-2xl font-bold">
            QRDine Restaurant
          </h1>

          <p className="text-gray-500">
            Table {tableId}
          </p>

          <SearchBar />

          <CategoryList
            category={category}
            setCategory={setCategory}
          />

        </div>

      </div>

      <div className="max-w-7xl mx-auto p-4 grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">

        {filteredFoods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}

      </div>

      <FloatingCart />

    </div>
  );
}