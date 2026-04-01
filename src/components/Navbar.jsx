import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";

const Navbar = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleLoginLogout = () => {
    if (isLoggedIn) {
      // Logout
      setIsLoggedIn(false);
      setIsUserMenuOpen(false);
    } else {
      // Redirect to Login page
      navigate("/login");
    }
  };

  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <nav className="bg-white border-b border-gray-200 dark:bg-gray-900">
      <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3">
          <img src="vite.svg" className="h-8" alt="LadduKaju Logo" />
          <span className="text-2xl font-semibold text-gray-900 dark:text-white">
            LadduKaju
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center md:space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-gray-900 dark:text-white hover:text-blue-600 md:px-3 ${
                isActive ? "text-blue-700 font-semibold" : ""
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `text-gray-900 dark:text-white hover:text-blue-600 md:px-3 ${
                isActive ? "text-blue-700 font-semibold" : ""
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `text-gray-900 dark:text-white hover:text-blue-600 md:px-3 ${
                isActive ? "text-blue-700 font-semibold" : ""
              }`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-gray-900 dark:text-white hover:text-blue-600 md:px-3 ${
                isActive ? "text-blue-700 font-semibold" : ""
              }`
            }
          >
            Contact
          </NavLink>
          <NavLink
            to="/cart"
            className="text-gray-900 dark:text-white hover:text-blue-600 md:px-3"
          >
            Cart (0)
          </NavLink>
        </div>

        {/* User/Login/Register Buttons */}
        <div className="flex items-center space-x-3 md:space-x-6">
          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={toggleUserMenu}
                className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600"
              >
                <img
                  className="w-8 h-8 rounded-full"
                  src="https://flowbite.com/docs/images/people/profile-picture-3.jpg"
                  alt="user"
                />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 rounded-lg shadow-lg py-2">
                  <p className="px-4 py-2 text-sm text-gray-900 dark:text-white">
                    Bonnie Green
                  </p>
                  <p className="px-4 py-1 text-xs text-gray-500 dark:text-gray-300">
                    name@LadduKaju.com
                  </p>
                  <hr className="my-1 border-gray-200 dark:border-gray-600" />
                  <NavLink
                    to="/dashboard"
                    className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                  >
                    Dashboard
                  </NavLink>
                  <NavLink
                    to="/settings"
                    className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                  >
                    Settings
                  </NavLink>
                  <NavLink
                    to="/earnings"
                    className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                  >
                    Earnings
                  </NavLink>
                  <button
                    onClick={handleLoginLogout}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                onClick={handleLoginLogout}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Login
              </button>

              <button
                onClick={handleRegister}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Register
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            type="button"
            className="inline-flex items-center p-2 text-gray-500 rounded-lg hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-600"
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isUserMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800">
          <NavLink to="/" className="block px-4 py-2 text-gray-900 dark:text-white">
            Home
          </NavLink>
          <NavLink to="/about" className="block px-4 py-2 text-gray-900 dark:text-white">
            About
          </NavLink>
          <NavLink to="/services" className="block px-4 py-2 text-gray-900 dark:text-white">
            Services
          </NavLink>
          <NavLink to="/contact" className="block px-4 py-2 text-gray-900 dark:text-white">
            Contact
          </NavLink>
          <NavLink to="/cart" className="block px-4 py-2 text-gray-900 dark:text-white">
            Cart (0)
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
