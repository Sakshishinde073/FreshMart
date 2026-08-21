import React from "react";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-950 via-green-900 to-lime-800 text-white">
      <div className="max-w-7xl mx-auto px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <div
              className="
            bg-lime-400 
            h-12 w-12 
            rounded-full 
            flex items-center justify-center 
            text-2xl shadow-lg"
            >
              🍎
            </div>

            <h1 className="text-3xl font-extrabold">
              Fresh<span className="text-lime-300">Fruit</span>
            </h1>
          </div>

          <p className="mt-5 text-green-100 leading-7">
            Delivering fresh, juicy and organic fruits directly from farms to
            your doorstep. Stay healthy, stay fresh 🍎🍊
          </p>
        </div>
        {/* Navigation */}

        <div>
          <h2 className="text-xl font-bold text-lime-300">Explore</h2>

          <ul className="mt-5 space-y-3 text-green-100">
            <li className="hover:text-lime-300 cursor-pointer transition">
              <Link to="/">🏠 Home</Link>
            </li>

            <li className="hover:text-lime-300 cursor-pointer transition">
              <Link to="/about">🌱 About Us</Link>
            </li>

            <li className="hover:text-lime-300 cursor-pointer transition">
              <Link to="/products">🍎 Product</Link>
            </li>

            <li className="hover:text-lime-300 cursor-pointer transition">
              <Link to="/contact">📞 Contact</Link>
            </li>
          </ul>
        </div>

        {/* Services */}

        <div>
          <h2 className="text-xl font-bold text-lime-300">Our Services</h2>

          <ul className="mt-5 space-y-3 text-green-100">
            <li className="hover:text-lime-300 cursor-pointer transition">
              🚚 Fast Fruit Delivery
            </li>

            <li className="hover:text-lime-300 cursor-pointer transition">
              🍊 Fresh Organic Fruits
            </li>

            <li className="hover:text-lime-300 cursor-pointer transition">
              💳 Secure Payment
            </li>

            <li className="hover:text-lime-300 cursor-pointer transition">
              ⭐ Premium Quality
            </li>
          </ul>
        </div>

        {/* Contact */}

        <div>
          <h2 className="text-xl font-bold text-lime-300">Contact Us</h2>

          <div className="mt-5 space-y-3 text-green-100">
            <p>📍 AhilyaNagar, Maharashtra</p>

            <p>📞 +91 98765 43210</p>

            <p>✉️ freshfruit@gmail.com</p>
          </div>

          {/* Social */}

          <div className="flex gap-4 mt-6">
            <button
              className="
            h-10 w-10 rounded-full 
            bg-white/10
            hover:bg-lime-300
            hover:text-green-900
            transition"
            >
              f
            </button>

            <button
              className="
            h-10 w-10 rounded-full 
            bg-white/10
            hover:bg-lime-300
            hover:text-green-900
            transition"
            >
              📷
            </button>

            <button
              className="
            h-10 w-10 rounded-full 
            bg-white/10
            hover:bg-lime-300
            hover:text-green-900
            transition"
            >
              in
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}

      <div
        className="
      border-t border-white/20 
      py-5 text-center 
      text-green-100 text-sm"
      >
        © 2026
        <span className="text-lime-300 font-semibold"> FreshFruit</span> | Fresh
        Organic Fruits Store 🍎
      </div>
    </footer>
  );
}

export default Footer;
