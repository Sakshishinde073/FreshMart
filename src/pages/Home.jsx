import React, { useEffect, useState } from "react";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import axios from "axios";
import Product_Card from "../common/Product_Card";

function Home() {
  const [current, setCurrent] = useState(0);
  const [images, setImages] = useState([]);
  const [feature_product, setFeature_product] = useState([]);
  const [new_product,setNew_product] = useState([]);
  const [best_selling,setBestselling_product] = useState([]);

  // Slider API
  useEffect(() => {
    axios
      .get("https://a2zithub.org/dairy/abi/slider_det")
      .then((response) => {
        setImages(response.data);
      });
  }, []);

  // Auto Slider
  useEffect(() => {
    if (images.length === 0) return;

    const slide = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(slide);
  }, [images.length]);

  // Featured Product API
  useEffect(() => {
    axios
      .get("https://a2zithub.org/dairy/abi/feature_product")
      .then((res) => {
        // console.log("Feature Products:", res.data);
        setFeature_product(res.data);
      });
  }, []);

  useEffect(()=>{
    axios.get("https://a2zithub.org/dairy/abi/new_product").then((res)=>{
      // console.log("New Product",res.data);
      setNew_product(res.data);
      
    })
  },[])

  useEffect(()=>{
    axios.get("https://a2zithub.org/dairy/abi/best_selling_product").then((res)=>{
      // console.log("Best Selling",res.data);
      setBestselling_product(res.data)
      
    })
  },[])

  return (
    <>
      <Navbar />

      {/* Slider */}
      <div className="w-full">
        {images.length > 0 ? (
          <img
            src={images[current]?.slider_img}
            alt="Fresh Fruits"
            className="w-full h-[550px] object-cover"
          />
        ) : (
          <div className="w-full h-[600px] flex justify-center items-center bg-green-100">
            <h2 className="text-green-800 text-2xl">
              Loading Images...
            </h2>
          </div>
        )}
      </div>

      {/* Products Section */}
      <section className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-8">

          {/* Featured Products */}
          <div className="mb-20">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-extrabold text-green-800">
                Featured Products
              </h2>

              <button className="flex items-center gap-3 bg-green-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-green-700 transition">
                View More
                <span className="text-xl">→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {feature_product.map((val, index) => (
                <>
                <Product_Card data={val} />
                </>
              ))}
            </div>
          </div>

          {/* New Products */}
          <div className="mb-20">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-extrabold text-green-800">
                New Products
              </h2>

              <button className="flex items-center gap-3 bg-green-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-green-700 transition">
                View More
                <span className="text-xl">→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {new_product.map((val, index) => (
               <>
                <Product_Card data={val} />
                </>
              ))}
            </div>
          </div>

          {/* Best Selling Products */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-extrabold text-green-800">
                Best Selling Products
              </h2>

              <button className="flex items-center gap-3 bg-green-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-green-700 transition">
                View More
                <span className="text-xl">→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {best_selling.map((val, index) => (
               <>
                <Product_Card data={val} />
                </>
              ))}
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;