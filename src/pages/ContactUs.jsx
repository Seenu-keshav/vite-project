import React from "react";
import ChatApp from "../components/ChatApp";

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6 relative">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          📞 Contact <span className="text-blue-600">Us</span>
        </h1>
        <p className="text-gray-600 max-w-md mx-auto">
          We'd love to hear from you! Please fill out the form below and our
          team will get back to you as soon as possible.
        </p>
      </div>

      {/* Contact Form Card */}
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg border border-gray-200">
        <form className="space-y-5">
          {/* Name Field */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              required
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              required
            />
          </div>

          {/* Subject Field */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Subject
            </label>
            <input
              type="text"
              placeholder="What's this about?"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            />
          </div>

          {/* Message Field */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Message
            </label>
            <textarea
              placeholder="Write your message..."
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Floating Chatbot (fixed position, appears on all pages if you keep it in App.jsx) */}
      <ChatApp />
    </div>
  );
};

export default ContactUs;

