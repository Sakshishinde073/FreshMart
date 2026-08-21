import { useEffect, useState } from "react";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import axios from "axios";
import { Link } from "react-router-dom";

function Cart() {

    const [data,setData] = useState([]);
    const [subtotal,setTotal] = useState(0);

    var obj={
        "token":localStorage.getItem("userToken")
    }

    useEffect(()=>{
        axios.post("https://a2zithub.org/dairy/abi/cart_list",obj).then((response)=>{
            //  console.log("Response",response.data);
            setData(response.data);

            var sum=0;

            for(var i=0;i<response.data.length;i++) {
              sum = sum + response.data[i].price * response.data[i].qty 
            }
            setTotal(sum);
            
        })
    },[remove])

    function remove(product_econ_cart_id) {
      var obj={
      "product_econ_cart_id":product_econ_cart_id,
      "token":localStorage.getItem("userToken")
      }
      axios.post("https://a2zithub.org/dairy/abi/remove_cart_qty",obj).then((response)=>{
        // console.log("Response",response);
        
      })
    }

    function qty_inc(product_econ_cart_id) {
      var obj={
      "product_econ_cart_id":product_econ_cart_id,
      "token":localStorage.getItem("userToken")
      }
      axios.post("https://a2zithub.org/dairy/abi/inc_cart_qty",obj).then((res)=>{
        // console.log("Inc",res); 
      })
    }

    function qty_dec(product_econ_cart_id) {
       var obj={
      "product_econ_cart_id":product_econ_cart_id,
      "token":localStorage.getItem("userToken")
      }
      axios.post("https://a2zithub.org/dairy/abi/dec_cart_qty",obj).then((res)=>{
        // console.log("Res",res);
        
      })
    }
  return (
    <>
      <Navbar />

      {/* Cart Section */}
      <div className="bg-gray-100 px-5 py-5">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Cart Page
        </h1>

        {/* Table */}
        <div className="max-w-7xl mx-auto">

          <div className="overflow-x-auto rounded-xl shadow-sm bg-white">

            <table className="w-full">

              {/* Table Header */}
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-5 py-4">Sr No</th>
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4">Image</th>
                  <th className="px-5 py-4">QTY</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {data.map((val,index)=>(
                    <tr className="border-b border-gray-100 hover:bg-gray-50">

                  {/* Sr No */}
                  <td className="px-5 py-5 text-center text-gray-600">
                  {index+1}
                  </td>

                  {/* Name */}
                  <td className="px-5 py-5 text-center font-semibold text-gray-700">
                    {val.product_name}
                  </td>

                  {/* Image */}
                  <td className="px-5 py-5">
                    <img
                      src={val.product_img}
                      alt="Apple"
                      className="w-25 h-25 object-contain mx-auto"
                    />
                  </td>

                  {/* Quantity */}
                  <td className="px-5 py-5">
                    <div className="flex justify-center items-center gap-3">

                      <button className="w-8 h-8 rounded-md bg-gray-100 text-gray-600 font-bold hover:bg-gray-200"
                     onClick={()=>qty_dec(val.product_econ_cart_id)}
                     >
                        -
                      </button>

                      <span className="font-semibold text-gray-700">
                        {val.qty}
                      </span>

                      <button className="w-8 h-8 rounded-md bg-gray-100 text-gray-600 font-bold hover:bg-gray-200"
                       onClick={()=>qty_inc (val.product_econ_cart_id)}
                       >
                        +
                      </button>

                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-5 py-5 text-center font-medium text-gray-700">
                    {val.price}
                  </td>

                  {/* Total */}
                  <td className="px-5 py-5 text-center font-bold text-gray-800">
                    {val.price*val.qty}
                  </td>

                  {/* Action */}
                  <td className="px-5 py-5 text-center">
                    {/* Remove Button */}
                    <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                    onClick= { ()=> remove (val.product_econ_cart_id)}
                    >
                      Remove
                    </button>
                   
                  </td>

                </tr>
                ))}
                
              </tbody>

            </table>

          </div>

          {/* Bottom Cart Summary */}
          <div className="flex items-center justify-between mt-3 bg-white rounded-xl shadow-sm p-6">

            {/* Grand Total - Left */}
            <div>
              <span className="text-lg font-semibold text-gray-700 mr-4">
                Grand Total:
              </span>

              <span className="text-2xl font-bold text-gray-800">
                ₹{subtotal}
              </span>
            </div>

            {/* Proceed To Checkout - Right */}
            <Link to={"/checkout"}>
            <button
              className="
                bg-green-800
                text-white
                px-8
                py-3
                rounded-lg
                font-semibold
                hover:bg-green-900
                transition
              "
            >
              Proceed to Checkout
            </button>
            </Link>

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Cart;