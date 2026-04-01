import React, { useState } from "react";
import signupImg from "../assets/img1.jpg";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    profileImage: null,
  });

  const [preview, setPreview] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        profileImage: file,
      }));
      setPreview(URL.createObjectURL(file));
    }
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Registration successful!");
    console.log(formData);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-pink-400 via-orange-300 to-yellow-300 p-4">
      <div className="flex w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden bg-white">
        {/* Left Image Section */}
        <div className="hidden md:flex md:w-1/2 relative bg-purple-700 text-white">
          <img
            src={signupImg}
            alt="Sign Up"
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="relative z-10 flex flex-col justify-center items-center w-full h-full p-8 backdrop-blur-sm bg-black/30">
            <h2 className="text-4xl font-semibold mb-2">Sign Up</h2>
            <p className="text-sm text-gray-200">
              Privacy Policy & Terms of Service
            </p>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            Create Account
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-purple-600 outline-none p-2"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-purple-600 outline-none p-2"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-purple-600 outline-none p-2"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-purple-600 outline-none p-2"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Upload Profile Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full border-b-2 border-gray-300 focus:border-purple-600 outline-none p-2"
              />
              {preview && (
                <div className="mt-4 flex justify-center">
                  <img
                    src={preview}
                    alt="Profile Preview"
                    className="w-24 h-24 rounded-full object-cover border-2 border-purple-500 shadow-md"
                  />
                </div>
              )}
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-purple-700 text-white font-semibold py-2 rounded-md hover:bg-purple-800 transition"
            >
              Register
            </button>

            {/* Sign in Link */}
            <p className="text-sm text-center mt-4 text-gray-600">
              Already have an account?{" "}
              <a
                href="/Login"
                className="text-purple-700 font-semibold hover:underline"
              >
                Sign in
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
