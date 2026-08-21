import { useEffect, useState } from "react";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Checkout() {

    const navigate = useNavigate();

    const [area,setArea] = useState("");
    const [city,setCity] = useState("");
    const [district,setDestrict] = useState("");
    const [state,setState] = useState("");
    const [country,setContry] = useState("");
    const [pincode,setPincode] = useState("");
    const [payment_type,setPayment_Type] = useState("");
    const [info,setInfo] = useState([]);
    const [subtotal,setTotal] = useState(0);

    function placeOrder(e) {
        e.preventDefault();
        var obj={
            area,
            city,
            district,
            state,
            country,
            pincode,
            payment_type,
            "token":localStorage.getItem("userToken")
        }
        axios.post("https://a2zithub.org/dairy/abi/place_order",obj).then((res)=>{
            // console.log("Order",res.data);
            console.log(obj);
            
            navigate("/products")
            
        })
    }

    var obj={
                "token":localStorage.getItem("userToken")
            }

    useEffect(()=>{
            
            axios.post("https://a2zithub.org/dairy/abi/cart_list",obj).then((res)=>{
                // console.log("Response",res.data);
                setInfo(res.data)

                var sum=0;

            for(var i=0;i<res.data.length;i++) {
              sum = sum + res.data[i].price * res.data[i].qty 
            }
            setTotal(sum);
                
            })
        },[])
  return (
    <>
      <Navbar />

      <div className="bg-gray-50 min-h-screen py-10 px-5">
        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Checkout
            </h1>
            
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-7">

            {/* Shipping Address */}
            <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-7 shadow-sm">

              <h2 className="text-xl font-semibold text-gray-900 mb-7">
                📍 Shipping Address
              </h2>

              <form className="space-y-5" onSubmit={placeOrder}>

                {/* Area */}
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Street / Area Address
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. 123 Main Street, Apt 4B"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                    onChange={(e)=>setArea(e.target.value)}
                  />
                </div>

                {/* City + District */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-2">
                      City
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. Pune"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                      onChange={(e)=>setCity(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-2">
                      District
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. Pune District"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                      onChange={(e)=>setDestrict(e.target.value)}
                    />
                  </div>

                </div>

                {/* State + Pincode */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-2">
                      State / Province
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. Maharashtra"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                      onChange={(e)=>setState(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-2">
                      Postal / PIN Code
                    </label>

                    <input
                      type="number"
                      placeholder="e.g. 411001"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                      onChange={(e)=>setPincode(e.target.value)}
                    />
                  </div>

                </div>

                {/* Country */}
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Country
                  </label>

                  <select
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                    onChange={(e)=>setContry(e.target.value)}
                  >
                    <option>Select Country</option>
                    <option>India</option>
                    <option>USA</option>
                    <option>UK</option>
                  </select>
                </div>

                 <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Select Payemt Type
                  </label>

                  <select
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                    onChange={(e)=>setPayment_Type(e.target.value)}
                  >
                    <option>Select Paymet</option>
                    <option>Online</option>
                    <option>Cash On Delivery</option>
                    
                  </select>
                </div>

                {/* Place Order */}
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-200 mt-2"
                >
                  Place Order →
                </button>

              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-7 shadow-sm h-fit">

              <h2 className="text-xl font-semibold text-gray-900 mb-7">
                Order Summary
              </h2>

              {info.map((val,index)=>(
                <>
                 {/* Product */}
              <div className="flex items-center justify-between pb-6 border-b border-gray-200">

                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-xs text-gray-400">
                      <img src={val.product_img} alt="" />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-800">
                      {val.product_name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Qty: {val.qty} 
                    </p>
                  </div>

                </div>

                <span className="text-sm font-semibold text-gray-800">
                  ₹{val.price*val.qty}
                </span>

              </div>
                </>
              ))}

             

             
              {/* Total */}
              <div className="flex justify-between pt-5">
                <span className="text-base font-bold text-gray-900">
                  Total
                </span>

                <span className="text-base font-bold text-gray-900">
                  ₹{subtotal}
                </span>
              </div>

              {/* Bottom Info */}
              <div className="flex justify-center gap-5 mt-7 text-xs text-gray-400">
                <span>🔒 Secure Payment</span>
                <span>⚡ Fast Delivery</span>
              </div>

            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Checkout;