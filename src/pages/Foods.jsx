import { useState } from "react";

import Layout from "../components/layout/Layout";
import FoodToolbar from "../components/foods/FoodToolbar";
import FoodTable from "../components/foods/FoodTable";
import AddFoodModal from "../components/foods/AddFoodModal";

import foodsData from "../data/foods";

export default function Foods() {

    const [foods,setFoods]=useState(foodsData);

    const [search,setSearch]=useState("");

    const [open,setOpen]=useState(false);

    const filteredFoods=foods.filter(food=>

        food.name.toLowerCase().includes(search.toLowerCase())

    );

    return(

        <Layout>

            <div className="mb-6">

                <h1 className="text-3xl font-bold">

                    Food Menu

                </h1>

                <p className="text-gray-500">

                    Manage Restaurant Foods

                </p>

            </div>

            <FoodToolbar

                search={search}

                setSearch={setSearch}

                onAdd={()=>setOpen(true)}

            />

            <FoodTable

                foods={filteredFoods}

            />

            <AddFoodModal

                open={open}

                onClose={()=>setOpen(false)}

                setFoods={setFoods}

            />

        </Layout>

    )

}