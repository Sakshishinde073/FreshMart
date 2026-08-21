import { useEffect, useState } from "react";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import axios from "axios";
import { Link } from "react-router-dom";

function Order_List() {

  const [data, setData] = useState([]);

  useEffect(() => {
    var obj = {
      token: localStorage.getItem("userToken")
    };

    axios
      .post("https://a2zithub.org/dairy/abi/order_list", obj)
      .then((res) => {
        // console.log("Response", res.data);
        setData(res.data.order_det || []);
      });
  }, []);

  return (
    <>
      <Navbar />

      {/* Order List Section */}
      <div className="bg-gray-100 min-h-screen px-5 py-8">

        {/* Heading */}
        <div className="max-w-7xl mx-auto mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
            Order List
          </h1>

          <p className="text-center text-gray-500 mt-2">
            Check your previous orders and payment details
          </p>
        </div>

        {/* Table Card */}
        <div className="max-w-7xl mx-auto">

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">

            {/* Responsive Table */}
            <div className="overflow-x-auto">

              <table className="w-full min-w-[900px]">

                {/* Table Header */}
                <thead className="bg-gray-800 text-white">

                  <tr>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Order ID
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Date
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Payment
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Amount
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Address
                    </th>

                    <th className="px-6 py-4 text-center text-sm font-semibold">
                      Action
                    </th>

                  </tr>

                </thead>

                {/* Table Body */}
                <tbody>

                  {data.length > 0 ? (

                    data.map((val, index) => (

                      <tr
                        key={index}
                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                      >

                        {/* Order ID */}
                        <td className="px-6 py-5">

                          <span className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg font-semibold text-sm">
                            {val.product_order_id}
                          </span>

                        </td>

                        {/* Date */}
                        <td className="px-6 py-5 text-gray-600">
                          {val.entry_date}
                        </td>

                        {/* Payment */}
                        <td className="px-6 py-5">

                          <span className="inline-flex items-center bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">
                            {val.payment_type}
                          </span>

                        </td>

                        {/* Amount */}
                        <td className="px-6 py-5">

                          <span className="text-lg font-bold text-gray-800">
                            ₹{val.ttl_amount}
                          </span>

                        </td>

                        {/* Address */}
                        <td className="px-6 py-5">

                          <div className="max-w-[220px] text-gray-600 text-sm">
                            {val.area}
                          </div>

                        </td>

                        {/* Action */}
                        <td className="px-6 py-5 text-center">

                          <Link to={`/view_details/${val.product_order_id}`}>
                          <button
                            className="
                              bg-indigo-600
                              text-white
                              px-5
                              py-2.5
                              rounded-lg
                              text-sm
                              font-semibold
                              hover:bg-indigo-700
                              active:scale-95
                              transition
                              shadow-sm
                            "
                          >
                            View Products
                          </button>
                          </Link>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>

                      <td
                        colSpan="6"
                        className="text-center py-16"
                      >

                        <div className="text-gray-400">

                          <div className="text-5xl mb-3">
                            📦
                          </div>

                          <h2 className="text-xl font-semibold text-gray-700">
                            No Orders Found
                          </h2>

                          <p className="text-gray-500 mt-1">
                            You haven't placed any orders yet.
                          </p>

                        </div>

                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Order_List;