import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaAppleAlt,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navClass = ({ isActive }) =>
    `px-5 py-2 rounded-full font-semibold transition ${
      isActive
        ? "bg-green-600 text-white shadow-md"
        : "text-gray-700 hover:bg-green-50 hover:text-green-600"
    }`;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">

        {/* ================= TOP NAVBAR ================= */}
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 sm:gap-3"
          >
            <div
              className="
                w-10 h-10 sm:w-11 sm:h-11
                rounded-full
                bg-green-600
                flex items-center justify-center
                text-white
                shadow-md
              "
            >
              <FaAppleAlt className="text-lg sm:text-xl" />
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-green-600 leading-none">
                Fresh<span className="text-green-800">Fruit</span>
              </h1>

              <p className="hidden sm:block text-xs text-gray-500 mt-1">
                Organic Fruit Store
              </p>
            </div>
          </Link>

          {/* ================= DESKTOP MENU ================= */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            <NavLink to="/" className={navClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={navClass}>
              About
            </NavLink>

            <NavLink to="/products" className={navClass}>
              Products
            </NavLink>

            <NavLink to="/contact" className={navClass}>
              Contact
            </NavLink>
          </div>

          {/* ================= DESKTOP RIGHT SIDE ================= */}
          {localStorage.getItem("userToken") ? (
            <div className="hidden md:flex items-center gap-4">

              {/* Cart */}
              <Link
                to="/cart"
                className="
                  w-11 h-11
                  rounded-full
                  bg-green-600
                  text-white
                  flex items-center justify-center
                  hover:bg-green-700
                  transition
                  shadow-md
                "
              >
                <FaShoppingCart size={20} />
              </Link>

              {/* Profile */}
              <Link
                to="/profile"
                className="
                  w-11 h-11
                  rounded-full
                  border-2
                  border-green-600
                  text-green-600
                  flex items-center justify-center
                  hover:bg-green-600
                  hover:text-white
                  transition
                "
              >
                <FaUser size={19} />
              </Link>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3">

              {/* Login */}
              <Link
                to="/login"
                className="
                  px-5 py-2
                  rounded-full
                  bg-green-600
                  text-white
                  font-semibold
                  hover:bg-green-700
                  transition
                  shadow-md
                "
              >
                Login
              </Link>

              {/* Create Account */}
              <Link
                to="/new_account"
                className="
                  px-5 py-2
                  rounded-full
                  border-2
                  border-green-600
                  text-green-600
                  font-semibold
                  hover:bg-green-600
                  hover:text-white
                  transition
                "
              >
                Create New Account
              </Link>
            </div>
          )}

          {/* ================= MOBILE HAMBURGER ================= */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              md:hidden
              w-10 h-10
              rounded-lg
              bg-green-600
              text-white
              flex items-center justify-center
              hover:bg-green-700
              transition
            "
          >
            {menuOpen ? (
              <FaTimes size={20} />
            ) : (
              <FaBars size={20} />
            )}
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}
        {menuOpen && (
          <div className="md:hidden mt-4 pb-3 border-t border-gray-100 pt-4">

            {/* Navigation Links */}
            <div className="flex flex-col gap-2">

              <NavLink
                to="/"
                onClick={closeMenu}
                className={navClass}
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                onClick={closeMenu}
                className={navClass}
              >
                About
              </NavLink>

              <NavLink
                to="/products"
                onClick={closeMenu}
                className={navClass}
              >
                Products
              </NavLink>

              <NavLink
                to="/contact"
                onClick={closeMenu}
                className={navClass}
              >
                Contact
              </NavLink>
            </div>

            {/* ================= MOBILE USER SECTION ================= */}
            {localStorage.getItem("userToken") ? (
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200">

                {/* Cart */}
                <Link
                  to="/cart"
                  onClick={closeMenu}
                  className="
                    flex-1
                    h-11
                    rounded-lg
                    bg-green-600
                    text-white
                    flex items-center justify-center
                    gap-2
                    hover:bg-green-700
                    transition
                  "
                >
                  <FaShoppingCart />
                  Cart
                </Link>

                {/* Profile */}
                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="
                    flex-1
                    h-11
                    rounded-lg
                    border-2
                    border-green-600
                    text-green-600
                    flex items-center justify-center
                    gap-2
                    hover:bg-green-600
                    hover:text-white
                    transition
                  "
                >
                  <FaUser />
                  Profile
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-200">

                {/* Login */}
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="
                    w-full
                    py-2.5
                    rounded-lg
                    bg-green-600
                    text-white
                    text-center
                    font-semibold
                    hover:bg-green-700
                    transition
                    shadow-md
                  "
                >
                  Login
                </Link>

                {/* Create Account */}
                <Link
                  to="/new_account"
                  onClick={closeMenu}
                  className="
                    w-full
                    py-2.5
                    rounded-lg
                    border-2
                    border-green-600
                    text-green-600
                    text-center
                    font-semibold
                    hover:bg-green-600
                    hover:text-white
                    transition
                  "
                >
                  Create New Account
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;