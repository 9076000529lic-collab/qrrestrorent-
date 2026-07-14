import { CheckCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function OrderSuccess(){

const {state}=useLocation();

return(

<div className="min-h-screen flex items-center justify-center bg-slate-100 p-5">

<div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-lg w-full">

<CheckCircle
size={90}
className="text-green-600 mx-auto"
/>

<h1 className="text-4xl font-bold mt-6">

Order Placed Successfully 🎉

</h1>

<p className="mt-4 text-gray-500">

Your order has been received.

</p>

<div className="bg-slate-100 rounded-xl p-5 mt-6">

<h2 className="font-bold">

Order Number

</h2>

<p className="text-2xl font-bold text-blue-600">

{state?.orderNumber}

</p>

<h3 className="mt-4">

Total

</h3>

<p className="text-3xl font-bold">

₹{state?.total.toFixed(2)}

</p>

</div>

<div className="grid gap-4 mt-8">

<Link

to={`/track-order/${state?.orderNumber}`}

className="bg-blue-600 text-white rounded-xl py-4"

>

Track Order

</Link>

<Link

to={`/menu/1`}

className="border rounded-xl py-4"

>

Back To Menu

</Link>

</div>

</div>

</div>

)

}