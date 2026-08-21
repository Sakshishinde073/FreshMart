import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [user_mobile, setMobile] = useState("");
  const [user_password, setPassword] = useState("");
  const [error,setError] = useState("");

  function login_user(e) {
    e.preventDefault();
    var obj = {
      user_mobile: user_mobile,
      user_password: user_password,
    };
    axios.post("https://a2zithub.org/dairy/abi/user_login", obj).then((res) => {
      // console.log("Response Data", res.data);

      if(res.data.status=="success"){
       localStorage.setItem("userToken",res.data.token);
       navigate("/products");
      }else{
        setError("Invalid User & Password");
      }
    });
     
  }
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-green-50 flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
          <h1 className="text-3xl font-extrabold text-center text-green-700">
            Login Here..!!
          </h1>

          <p className="text-center text-gray-500 mt-2">
            Welcome back to FreshFruit 🍎
          </p>
          <p className="text-red-500 text-center font-bold">{error}</p>
            <form
              className="mt-8 space-y-5"
              onSubmit={login_user}
              autoComplete="off"
            >
           <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Mobile
              </label>

              <input
                type="number"
                placeholder="Enter your mobile"
                className="
                  w-full
                  px-4 py-3
                  border border-gray-300
                  rounded-xl
                  outline-none
                  focus:border-green-600
                  focus:ring-2
                  focus:ring-green-100
                "
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                autoComplete="new-password"
                className="
                w-full
                px-4 py-3
                border border-gray-300
                rounded-xl
                outline-none
                focus:border-green-600
                focus:ring-2
                focus:ring-green-100
              "
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="
                w-full
                py-3
                rounded-xl
                bg-green-600
                text-white
                font-bold
                hover:bg-green-700
                transition
                shadow-md
              "
            >
              Login
            </button>
          </form>

          <p className="text-center text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link
              to="/new_account"
              className="text-green-600 font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;
