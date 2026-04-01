import React from "react";
import ChatApp from "../components/ChatApp";
import { Truck, RefreshCw, Headphones, ShieldCheck, CreditCard, Package } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Truck className="text-blue-600 w-12 h-12 mb-4" />,
      title: "Fast Delivery",
      desc: "Get your products delivered quickly and safely right to your doorstep with real-time tracking.",
    },
    {
      icon: <RefreshCw className="text-green-600 w-12 h-12 mb-4" />,
      title: "Easy Returns",
      desc: "Hassle-free return and replacement policy within 7 days of delivery for all eligible products.",
    },
    {
      icon: <Headphones className="text-indigo-600 w-12 h-12 mb-4" />,
      title: "24/7 Customer Support",
      desc: "Our support team is always ready to help you with your orders, returns, and account queries.",
    },
    {
      icon: <ShieldCheck className="text-purple-600 w-12 h-12 mb-4" />,
      title: "Secure Payments",
      desc: "We ensure 100% secure and encrypted transactions through trusted payment gateways.",
    },
    {
      icon: <CreditCard className="text-yellow-600 w-12 h-12 mb-4" />,
      title: "Multiple Payment Options",
      desc: "Pay easily using Credit/Debit Cards, UPI, Wallets, or Cash on Delivery — your choice!",
    },
    {
      icon: <Package className="text-red-600 w-12 h-12 mb-4" />,
      title: "Quality Assurance",
      desc: "Each product is checked for quality and authenticity before it reaches your hands.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      {/* Header Section */}
      <div className="text-center mb-12 max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          Our <span className="text-blue-600">Services</span>
        </h1>
        <p className="text-gray-600 text-lg">
          Explore the range of services that make{" "}
          <span className="font-semibold text-blue-700">LadduKaju Store</span> 
          your trusted shopping destination — from fast delivery to easy returns.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 text-center border border-gray-100 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex flex-col items-center">
              {service.icon}
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h2>
              <p className="text-gray-600 text-sm">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>
          Need help with your order? Contact{" "}
          <span className="text-blue-600 font-semibold">Customer Support</span> anytime!
        </p>
      </div>

      {/* Floating Chatbot (optional, can remove if not needed) */}
      <ChatApp />
    </div>
  );
};

export default Services;
