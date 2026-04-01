
import React, { useState } from "react";
import loginImg from "../assets/img.jpg";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login successful!");
  };

  return (
    <div className="flex min-h-screen justify-center items-center bg-teal-900">
      <div className="flex w-full max-w-4xl overflow-hidden rounded-2xl shadow-2xl">
        {/* Left Image Section */}
        <div className="hidden md:flex w-1/2 bg-teal-900 items-center justify-center">
          <img
            src={loginImg}
            alt="Login Illustration"
            className="w-3/4 object-contain"
          />
        </div>

        {/* Right Form Section */}
        <div className="w-full md:w-1/2 bg-yellow-400 flex flex-col justify-center items-center p-8">
          <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-sm">
            <h3 className="text-gray-600 text-xs font-semibold uppercase mb-4 tracking-wide">
              Already Members
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-yellow-500"
                />
              </div>
              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-yellow-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-900 text-white font-semibold py-2 rounded-md hover:bg-teal-800 transition"
              >
                <a href="/">
                Sign In
                </a>
              </button>
            </form>

            <p className="text-xs text-gray-400 text-right mt-2 cursor-pointer hover:underline">
              Need help?
            </p>
          </div>

          <p className="text-sm text-gray-800 mt-6">
            Don’t have an account yet?{" "}
            <a
              href="Register"
              className="font-semibold text-teal-900 hover:underline"
            >
              Create an account
              <span className="text-teal-900 font-semibold"> here</span>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

