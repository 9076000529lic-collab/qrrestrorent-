import { useSelector } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
    

  const items = useSelector(state => state.cart.items);

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  const navigate = useNavigate();
  const gst = subtotal * 0.05;

  const total = subtotal + gst;

  const [payment, setPayment] = useState("COD");
  const placeOrder = () => {

    const orderNumber = "ORD" + Date.now();

    navigate("/order-success",{
        state:{
            orderNumber,
            total
        }
    });

}

  return (

    <div className="min-h-screen bg-slate-100">

      <div className="max-w-6xl mx-auto p-5">

        <h1 className="text-3xl font-bold mb-6">

          Checkout

        </h1>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Left */}

          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">

            <h2 className="text-xl font-bold mb-5">

              Customer Details

            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                placeholder="Customer Name"
                className="border rounded-xl p-3"
              />

              <input
                placeholder="Mobile Number"
                className="border rounded-xl p-3"
              />

            </div>

            <textarea
              rows="4"
              placeholder="Special Instructions"
              className="border rounded-xl p-3 mt-4 w-full"
            />

            <h2 className="text-xl font-bold mt-8 mb-4">

              Payment Method

            </h2>

            <div className="space-y-3">

              <label className="flex items-center gap-3">

                <input
                  type="radio"
                  checked={payment==="COD"}
                  onChange={()=>setPayment("COD")}
                />

                Cash On Delivery

              </label>

              <label className="flex items-center gap-3">

                <input
                  type="radio"
                  checked={payment==="UPI"}
                  onChange={()=>setPayment("UPI")}
                />

                UPI

              </label>

              <label className="flex items-center gap-3">

                <input
                  type="radio"
                  checked={payment==="Razorpay"}
                  onChange={()=>setPayment("Razorpay")}
                />

                Razorpay

              </label>

            </div>

          </div>

          {/* Right */}

          <div className="bg-white rounded-2xl shadow p-6 h-fit sticky top-5">

            <h2 className="text-xl font-bold mb-5">

              Order Summary

            </h2>

            <div className="space-y-3">

              {items.map(item => (

                <div
                  key={item.id}
                  className="flex justify-between"
                >

                  <span>

                    {item.name} × {item.quantity}

                  </span>

                  <span>

                    ₹{item.price * item.quantity}

                  </span>

                </div>

              ))}

            </div>

            <hr className="my-5"/>

            <div className="flex justify-between">

              <span>Subtotal</span>

              <span>₹{subtotal}</span>

            </div>

            <div className="flex justify-between mt-2">

              <span>GST</span>

              <span>₹{gst.toFixed(2)}</span>

            </div>

            <div className="flex justify-between text-xl font-bold mt-5">

              <span>Total</span>

              <span>₹{total.toFixed(2)}</span>

            </div>

            <button
onClick={placeOrder}
className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl"
>

Place Order

</button>

          </div>

        </div>

      </div>

    </div>

  );

}