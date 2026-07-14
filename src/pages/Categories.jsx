import { useState } from "react";
import Layout from "../components/layout/Layout";
import CategoryToolbar from "../components/categories/CategoryToolbar";
import CategoryTable from "../components/categories/CategoryTable";
import AddCategoryModal from "../components/categories/AddCategoryModal";
import categoriesData from "../data/categories";

export default function Categories() {
  const [categories, setCategories] = useState(categoriesData);

  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);

  const filtered = categories.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="mb-6">

        <h1 className="text-3xl font-bold">
          Categories
        </h1>

        <p className="text-gray-500">
          Manage Food Categories
        </p>

      </div>

      <CategoryToolbar
        search={search}
        setSearch={setSearch}
        onAdd={() => setOpen(true)}
      />

      <CategoryTable
        categories={filtered}
      />

      <AddCategoryModal
        open={open}
        onClose={() => setOpen(false)}
        setCategories={setCategories}
      />
    </Layout>
  );
}