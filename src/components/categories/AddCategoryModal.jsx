import { useState } from "react";

export default function AddCategoryModal({
  open,
  onClose,
  setCategories,
}) {

  const [name,setName]=useState("");

  const [image,setImage]=useState("");

  if(!open) return null;

  const saveCategory=()=>{

    if(!name) return;

    setCategories(prev=>[
      ...prev,
      {
        id:Date.now(),
        name,
        image:image || "https://picsum.photos/60",
        foods:0,
        status:"Active"
      }
    ]);

    setName("");

    setImage("");

    onClose();

  }

  return(

<div className="fixed inset-0 bg-black/50 flex justify-center items-center">

<div className="bg-white rounded-2xl w-96 p-6">

<h2 className="text-2xl font-bold mb-5">

Add Category

</h2>

<input

value={name}

onChange={(e)=>setName(e.target.value)}

placeholder="Category Name"

className="w-full border rounded-xl p-3 mb-4"

/>

<input

value={image}

onChange={(e)=>setImage(e.target.value)}

placeholder="Image URL"

className="w-full border rounded-xl p-3 mb-5"

/>

<div className="flex justify-end gap-3">

<button

onClick={onClose}

className="bg-gray-200 px-5 py-2 rounded-xl"

>

Cancel

</button>

<button

onClick={saveCategory}

className="bg-blue-600 text-white px-5 py-2 rounded-xl"

>

Save

</button>

</div>

</div>

</div>

)

}