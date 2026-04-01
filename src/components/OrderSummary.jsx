import React from "react";
import { Star, MapPin } from "lucide-react";
import { Link } from "react-router";

export default function OrderSummary() {
  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-4 font-sans">
      <h2 className="text-xl font-semibold mb-3">Order Summary</h2>

      {/* Address Section */}
      <div className="border p-3 rounded-lg mb-4">
        <h3 className="font-medium text-gray-800 mb-1">Deliver to:</h3>
        <p className="font-semibold">LadduKaju <span className="text-sm bg-gray-200 px-2 py-0.5 rounded-md ml-1">HOME</span></p>
        <p className="text-sm text-gray-700">C46A, Sanjay Gram, Rajeev Nagar, Home, Gurugram 122001</p>
        <p className="text-sm text-gray-700">8406009507</p>
        <p className="text-xs text-yellow-600 mt-2">
          Address details insufficient. Set location on map for accuracy.
        </p>
        <button className="mt-2 px-3 py-1 text-sm font-medium border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50">
          Set Location
        </button>
      </div>

      {/* Product Details */}
      <div className="flex items-start gap-3 border-b pb-3 mb-3">
        <img
          src="{}"
          alt="{}"
          className="w-20 rounded-lg"
        />
        <div>
          <h4 className="font-semibold text-gray-800">{}</h4>
          <p className="text-sm text-gray-600"></p>
          <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
            <span>  </span>
          </div>
          <p className="text-sm mt-1">
            <span className="line-through text-gray-400">₹{}</span>{" "}
            <span className="font-semibold text-lg text-gray-800">₹{}</span>{" "}
            <span className="text-green-600 font-medium">34% off</span>
          </p>
          <p className="text-xs text-gray-500">+ ₹29 Protect Promise Fee</p>
        </div>
      </div>

      {/* Delivery Options */}
      <div className="mb-3">
        <label className="flex items-center space-x-2">
          <input type="radio" name="delivery" className="accent-blue-600" />
          <span>Delivery in 24 hours</span>
        </label>
        <label className="flex items-center space-x-2 mt-1">
          <input type="radio" name="delivery" defaultChecked className="accent-blue-600" />
          <span>
            Delivery in <b className="text-pink-600">24 Hours</b> 
          </span>
        </label>
        <p className="text-xs text-gray-500 mt-1">Changed to a new seller for a faster delivery</p>
      </div>

      {/* Total & Continue */}
      <div className="bg-green-50 p-2 rounded-lg mb-3 text-center text-green-700 font-medium">
        You’ll save some rupes₹ on this order!
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500 line-through">₹{}</p>
          <p className="text-2xl font-bold text-gray-800">₹{}</p>
        </div>
        <Link
  to="/payments"
  className="bg-yellow-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition"
>
  Continue
</Link>
      </div>
    </div>
  );
}

export { OrderSummary };