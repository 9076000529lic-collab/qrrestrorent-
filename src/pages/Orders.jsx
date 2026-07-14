import { useState } from "react";

import Layout from "../components/layout/Layout";
import OrdersTable from "../components/orders/OrdersTable";
import OrderToolbar from "../components/orders/OrderToolbar";

export default function Orders(){

const [search,setSearch]=useState("");

const [status,setStatus]=useState("");

return(

<Layout>

<div className="mb-6">

<h1 className="text-3xl font-bold">

Orders

</h1>

<p className="text-gray-500">

Manage Restaurant Orders

</p>

</div>

<OrderToolbar

search={search}

setSearch={setSearch}

status={status}

setStatus={setStatus}

/>

<OrdersTable

search={search}

status={status}

/>

</Layout>

)

}