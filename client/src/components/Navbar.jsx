import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {  useDispatch, useSelector, } from "react-redux";
import { logOutUser } from "../features/auth/authSlice";
import { TbBrandOauth } from "react-icons/tb";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/cart", label: "Cart" },
];

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogOut = () => {
    dispatch(logOutUser());
    setIsMenuOpen(false);
  };
  const cart = useSelector((state) => state.cart.items);
  const { items } = useSelector((state) => state.cart);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  return (
    <nav className="fixed top-0 left-0 right-0 backdrop-blur-lg bg-white/60 dark:bg-slate-900/60 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group transition hover:scale-105"
          >
            <TbBrandOauth className="text-4xl text-emerald-600 drop-shadow-md" />
            <span className="text-2xl font-extrabold text-gray-800 dark:text-white">
              E-Shop
            </span>
          </Link>

          {/* Desktop Navigation */}
          {user ? (
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`relative text-sm font-medium transition duration-300 ${
                    isActive(to)
                      ? "text-emerald-600"
                      : "text-gray-700 dark:text-gray-300 hover:text-emerald-500"
                  }`}
                >
                  {label}
                  {/* underline animation */}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] w-full rounded-full transition-transform duration-300 ${
                      isActive(to)
                        ? "bg-emerald-600 scale-x-100"
                        : "bg-emerald-600 scale-x-0 group-hover:scale-x-100"
                    }`}
                  ></span>
                </Link>
              ))}
            </div>
          ) : (
            <></>
          )}

          {/* User Menu */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <span className="text-gray-700 dark:text-gray-200 font-medium">
                  Hi, {user.name}
                </span>
                <button
                  onClick={handleLogOut}
                  className="px-4 py-2 bg-red-600 text-white rounded-xl shadow-md hover:bg-red-700 transition duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <button className="px-4 py-2 bg-white border rounded-xl text-emerald-600 shadow hover:bg-emerald-50 transition duration-300">
                    Login
                  </button>
                </Link>
                <Link to="/register">
                  <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl shadow-md hover:bg-emerald-700 transition duration-300">
                    Register
                  </button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 dark:text-white"
          >
            {isMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-4">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg font-medium transition ${
                  isActive(to)
                    ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-900"
                    : "text-gray-700 dark:text-gray-300 hover:text-emerald-600 hover:bg-gray-100 dark:hover:bg-slate-800"
                }`}
              >
                {label}
                {to === "/cart" && items.length > 0 && (
                  <span className="ml-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
                    {items.length}
                  </span>
                )}
              </Link>
            ))}

            {/* Auth buttons */}
            <div className="border-t pt-4 flex flex-col gap-3">
              {user ? (
                <>
                  <span className="text-gray-700 dark:text-gray-200">
                    Hi, {user.name}
                  </span>
                  <button
                    onClick={handleLogOut}
                    className="w-full px-4 py-2 bg-red-600 text-white rounded-xl shadow hover:bg-red-700 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-center px-4 py-2 bg-white border rounded-xl text-emerald-600 shadow hover:bg-emerald-50 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-center px-4 py-2 bg-emerald-600 text-white rounded-xl shadow hover:bg-emerald-700 transition"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;