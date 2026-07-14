import { useParams } from "react-router-dom";

const steps=[

"Pending",

"Accepted",

"Preparing",

"Ready",

"Delivered"

];

export default function TrackOrder(){

const {orderId}=useParams();

const currentStatus="Preparing";

const currentIndex=steps.indexOf(currentStatus);

return(

<div className="min-h-screen bg-slate-100">

<div className="max-w-3xl mx-auto p-6">

<h1 className="text-3xl font-bold">

Track Order

</h1>

<p className="text-gray-500">

Order : {orderId}

</p>

<div className="bg-white rounded-2xl shadow p-8 mt-8">

<div className="flex justify-between">

{

steps.map((step,index)=>(

<div
key={step}
className="flex-1 text-center"
>

<div

className={`mx-auto h-12 w-12 rounded-full flex items-center justify-center text-white font-bold

${

index<=currentIndex

?

"bg-green-600"

:

"bg-gray-300"

}

`}

>

{index+1}

</div>

<p className="mt-3 text-sm">

{step}

</p>

</div>

))

}

</div>

</div>

</div>

</div>

)

}