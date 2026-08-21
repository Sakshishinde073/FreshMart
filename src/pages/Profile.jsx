import React, { useEffect, useState } from "react";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
function Profile() {

    const navigate = useNavigate();
  const [profile, setProfile] = useState([]);

  useEffect(() => {
    var obj = {
      token: localStorage.getItem("userToken"),
    };
    axios
      .post("https://a2zithub.org/dairy/abi/user_profile", obj)
      .then((res) => {
        // console.log("Response", res.data.data);
        setProfile(res.data.data);
      });
  }, []);

  function logout() {
    localStorage.clear("userToken");
    navigate("/login")
  }
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 text-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* LEFT SIDEBAR */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
              {/* Profile Info */}
              <div className="flex items-center gap-4 border-b border-gray-100 pb-6 mb-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 overflow-hidden flex items-center justify-center">
                  <img
                    src={profile[0]?.profile}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {profile[0]?.user_name}
                  </h2>

                  <p className="text-xs text-gray-400">
                    {profile[0]?.user_email}
                  </p>
                </div>
              </div>

              {/* Menu */}
              <div className="space-y-1">
                {/* Personal Info */}
                <div className="flex items-center justify-between px-4 py-3 bg-indigo-50 text-indigo-600 font-medium rounded-xl">
                  <span className="flex items-center gap-3">
                    <span>👤</span>
                    <span>Personal Info</span>
                  </span>

                  <span className="text-xs text-indigo-400">Edit</span>
                </div>

                {/* Orders */}
                <Link to={"/order_list"}>
                <div className="flex items-center justify-between px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition cursor-pointer">
                  <span className="flex items-center gap-3">
                    <span>🛍️</span>
                    <span>Orders History</span>
                  </span>

                </div>
                </Link>

                {/* Wishlist */}
                <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition cursor-pointer">
                  <span>♡</span>
                  <span>Wishlist</span>
                </div>

                {/* Address */}
                <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition cursor-pointer">
                  <span>📍</span>
                  <span>Saved Addresses</span>
                </div>

                {/* Payment */}
                <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition cursor-pointer">
                  <span>💳</span>
                  <span>Payment Methods</span>
                </div>

                {/* Logout */}
                <div className="pt-6 mt-6 border-t border-gray-100">
                  <button
                  onClick={logout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3
                    bg-red-500 text-white rounded-xl font-medium
                    hover:bg-red-600 transition"
                  >
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </section>

            {/* RIGHT SECTION */}
            <section className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Personal Information
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    Manage your personal details and account preferences.
                  </p>
                </div>

                <button className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition">
                  Save Changes
                </button>
              </div>

              {/* Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* First Name */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                    First Name
                  </label>

                  <input
                    type="text"
                    value={profile[0]?.user_name}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-gray-800 font-medium"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={profile[0]?.user_email}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-gray-800 font-medium"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                    Phone Number
                  </label>

                  <input
                    type="text"
                    value={profile[0]?.user_mobile}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-gray-800 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                    Password
                  </label>

                  <input
                    type="text"
                    value={profile[0]?.user_password}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-gray-800 font-medium"
                  />
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Profile;
