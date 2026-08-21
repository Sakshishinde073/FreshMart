import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";

function View_Details() {
  const { order_Id } = useParams();

  const [data, setData] = useState({
    order_det: [],
    order_products: [],
  });

  useEffect(() => {
    const obj = {
      token: localStorage.getItem("userToken"),
      order_id: order_Id,
    };

    axios.post("https://a2zithub.org/dairy/abi/order_det", obj).then((res) => {
      // console.log("Response:", res.data);

      setData(res.data);
    });
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 py-10 px-5">
        {/* Product Details */}
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-700 mb-5">
            Product Details
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="px-4 py-3 text-left">Sr No</th>

                  <th className="px-4 py-3 text-left">Product</th>

                  <th className="px-4 py-3 text-center">Image</th>

                  <th className="px-4 py-3 text-center">Quantity</th>

                  <th className="px-4 py-3 text-right">Price</th>

                  <th className="px-4 py-3 text-right">Total</th>
                </tr>
              </thead>

              <tbody>
                {data.order_products.map((val, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-4">{index + 1}</td>

                    <td className="px-4 py-4 font-semibold text-gray-700">
                      {val.product_name}
                    </td>

                    <td className="px-4 py-4 text-center">
                      <img
                        src={val.product_img}
                        alt={val.product_name}
                        className="w-20 h-20 object-contain mx-auto"
                      />
                    </td>

                    <td className="px-4 py-4 text-center">{val.qty}</td>

                    <td className="px-4 py-4 text-right">₹{val.price}</td>

                    <td className="px-4 py-4 text-right font-semibold">
                      ₹{val.qty * val.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default View_Details;
