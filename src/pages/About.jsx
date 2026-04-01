import React from "react";
import ChatApp from "../components/ChatApp";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white flex flex-col items-center py-10 px-6 relative">
      {/* Header Section */}
      <div className="text-center max-w-3xl mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          🛍️ About <span className="text-blue-600">LadduKaju Store</span>
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Welcome to <span className="font-semibold text-blue-700">LadduKaju Store</span> — 
          your one-stop destination for high-quality products, unbeatable prices, 
          and a shopping experience you can trust. We bring you the best deals 
          from trusted brands, delivered straight to your door.
        </p>
      </div>

      {/* Main Content Section */}
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-4xl border border-gray-200">
        {/* Mission Section */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          🌟 Our Mission
        </h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Our mission is simple — to make online shopping easy, affordable, 
          and reliable for everyone. We’re dedicated to offering a wide range 
          of quality products with transparent pricing, fast delivery, and 
          friendly customer support.
        </p>

        {/* What We Offer Section */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          🚀 What We Offer
        </h2>
        <ul className="list-disc pl-5 text-gray-600 space-y-2 mb-6">
          <li>Exclusive deals and discounts on top-selling products.</li>
          <li>Fast and safe home delivery across India.</li>
          <li>Easy returns and replacements with no hidden conditions.</li>
          <li>Secure online payments and cash on delivery options.</li>
          <li>24/7 customer support for a seamless shopping experience.</li>
        </ul>

        {/* Why Choose Us Section */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          ❤️ Why Choose Us?
        </h2>
        <p className="text-gray-600 leading-relaxed">
          At <span className="font-semibold text-blue-700">LadduKaju Store</span>, 
          we believe in creating more than just a shopping platform — 
          we create a trusted connection with our customers. From quick delivery 
          to genuine products, we work hard to ensure every customer feels valued.
          <br />
          <br />
          Join thousands of happy customers who trust us for their daily shopping needs. 
          Because your satisfaction is our top priority.
        </p>
      </div>

      {/* Footer Message */}
      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>
          Have questions about our products or policies? Contact{" "}
          <span className="text-blue-600 font-semibold">Customer Support</span> anytime!
        </p>
      </div>

      {/* Floating Chatbot (optional) */}
      <ChatApp />
    </div>
  );
};

export default About;
