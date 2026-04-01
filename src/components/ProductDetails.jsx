import React from "react";
import { useParams } from "react-router";
import ChatApp from "../components/ChatApp";
import { Link } from "react-router";

const ProductDetails = () => {
  const { id } = useParams(); // Get the dynamic product ID from URL

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6 mt-10">
      <h1 className="text-2xl font-bold mb-3">Product Details</h1>
      <p className="text-gray-600 mb-2">
        Showing details of product with ID:{" "}
        <span className="font-semibold text-blue-600">{id}</span>
      </p>

      {/* These details can later be fetched from API or state */}
      <p className="text-gray-700 mb-4">
        Here you can display the full product description fetched using this ID.
      </p>

      <div className="flex gap-3">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          Add to Cart
        </button>
        {/* <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
          Buy Now
        </button> */}
        <Link
          to="/OrderSummary"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Buy Now
        </Link>
      </div>
      <ChatApp />
    </div>
  );
};

export default ProductDetails;
