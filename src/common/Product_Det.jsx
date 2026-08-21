import { useEffect, useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Product_Det() {

  const navigate= useNavigate();

  const { product_id } = useParams();
  const [data, setData] = useState({});
  
  var obj = {
    product_id: product_id,
    token: localStorage.getItem("userToken"),
  };

  useEffect(() => {
    axios.post("https://a2zithub.org/dairy/abi/product_by_id", obj).then((res) => {
        // console.log("Product Details", res.data);
        setData(res.data);
      });
  }, [addtocart]);

  function addtocart() {
    axios.post("https://a2zithub.org/dairy/abi/addtocart", obj).then((response) => {
        // console.log("AddToCart", response);

        
      });
  }

  function checklogin() {
    if(!localStorage.getItem("userToken")) {
      navigate("/login")
      
    }
  }

  return (
    <>
      <Navbar />

      {/* Product Details */}
      <section className="bg-green-50 min-h-screen  px-5">
        <h1 className="text-5xl font-bold text-center pt-7 pb-6">
          Product Deatils Page {data.product_tbl_id}
        </h1>
        <br />

        <div
          className="
            max-w-6xl 
            mx-auto 
            bg-white 
            rounded-3xl 
            shadow-xl 
            overflow-hidden
            grid 
            grid-cols-1 
            md:grid-cols-2
          "
        >
          {/* Product Image */}
          <div className="bg-green-100 flex items-center justify-center p-10">
            <img
              src={data.product_img}
              alt="Apple"
              className="
                w-full 
                max-w-md 
                h-96 
                object-cover 
                rounded-2xl 
                shadow-lg
              "
            />
          </div>

          {/* Product Information */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            {/* Product Name */}
            <h1 className="text-4xl font-bold text-green-800">
              {data.product_name}
            </h1>

            {/* Stock */}
            <span
              className="
                w-fit 
                mt-4 
                bg-green-100 
                text-green-700 
                px-4 
                py-2 
                rounded-full 
                text-sm 
                font-semibold
              "
            >
              ✓ In Stock
            </span>

            {/* Price */}
            <h2 className="text-4xl font-extrabold text-green-600 mt-6">
              ₹{data.price}
            </h2>

            {/* Description */}
            <p className="text-gray-600 leading-7 mt-5">{data.details}</p>

            {/* Buttons */}
            <div className="flex mt-8">
              {data.cart == "Yes" ? 
                <Link to={"/cart"}>
                <button
                className="
                px-8
                bg-blue-600
                text-white
                py-3
                rounded-xl
                font-semibold
                hover:bg-blue-700
                transition
                shadow-md
              "
                >
                  Go To Cart
                </button>
                </Link>
              : 
                <button></button>
              }

              {data.cart == "No" ? (
                // <Link to={"/cart"}>
                <button onClick={()=>{
                  addtocart(),
                  checklogin()
                }}
                className="
                px-8
                bg-green-600
                text-white
                py-3
                rounded-xl
                font-semibold
                hover:bg-green-700
                transition
                shadow-md
              "
                >
                  🛒Add To Cart
                </button>
                // </Link>
              ) : (
                <button></button>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Product_Det;
