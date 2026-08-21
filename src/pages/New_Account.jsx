import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function New_Account() {

        const navigate=useNavigate();

        const [user_name, setName] = useState("");
        const [user_mobile, setMobile] = useState("");
        const [user_email, setEmail] = useState("");
        const [user_password, setPassword] = useState("");

        function create_account(e){
            e.preventDefault();

            var obj={
                "user_name":user_name,
                "user_mobile":user_mobile,
                "user_email":user_email,
                "user_password":user_password
            }
            axios.post("https://a2zithub.org/dairy/abi/user_register",obj).then((res)=>{
                // console.log("Response Data",res.data);
                
            })
            navigate("/login")
        }

       
        return (
    <>
      <Navbar />

      <div className="min-h-screen bg-green-50 py-10 px-5">
        {/* Heading */}
        <div className="flex items-center justify-center mb-8">
          <h1 className="text-4xl font-bold text-green-700">
            Create New Account
          </h1>
        </div>

        {/* Form */}
        <div className="flex justify-center">
          <form
            className="
              w-full
              max-w-md
              bg-white
              p-8
              rounded-2xl
              shadow-xl
              space-y-5
            "
            onSubmit={create_account}
          >
            {/* User Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                User Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="
                  w-full
                  px-4 py-3
                  border border-gray-300
                  rounded-xl
                  outline-none
                  focus:border-green-600
                  focus:ring-2
                  focus:ring-green-200
                "
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* User Mobile */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                User Mobile
              </label>

              <input
                type="number"
                placeholder="Enter your mobile number"
                className="
                  w-full
                  px-4 py-3
                  border border-gray-300
                  rounded-xl
                  outline-none
                  focus:border-green-600
                  focus:ring-2
                  focus:ring-green-200
                "
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            {/* User Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                User Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full
                  px-4 py-3
                  border border-gray-300
                  rounded-xl
                  outline-none
                  focus:border-green-600
                  focus:ring-2
                  focus:ring-green-200
                "
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* User Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                User Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="
                  w-full
                  px-4 py-3
                  border border-gray-300
                  rounded-xl
                  outline-none
                  focus:border-green-600
                  focus:ring-2
                  focus:ring-green-200
                "
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="
                w-full
                py-3
                bg-green-600
                text-white
                font-bold
                rounded-xl
                hover:bg-green-700
                transition
                shadow-md
              "
            >
              Create Account
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default New_Account;
