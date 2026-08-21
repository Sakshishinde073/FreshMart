import axios from "axios";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import Product_Card from "../common/Product_Card";
import { useState, useEffect } from "react";

function Product() {
    const [data,setData] = useState([]);

    useEffect(()=>{
        axios.get("https://a2zithub.org/dairy/abi/product_det").then(res=>{
            //  console.log("Response",res.data);
            setData(res.data);
        })
    },[])
    return(
        <>
        <Navbar/>
        <h1 className="text-5xl font-bold text-center pt-7 pb-6">Product Page </h1><br />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-7">

            {data.map((val,index) => (
                <>
                <Product_Card data={val} />
                </>
                
            ))}
        </div>
        <Footer/>
        </>
    )
}
export default Product