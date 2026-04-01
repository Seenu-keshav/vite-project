import React, { useState } from "react";
import { Link } from "react-router";

const Card = ({ product }) => {
  // State to track if product is added to cart
  const [added, setAdded] = useState(false);

  // Calculate 15% discount
  const discountedPrice = (product.price * 0.85).toFixed(2);

  // Handle add to cart click
  const handleAddToCart = () => {
    setAdded(!added); // toggle active state
  };

  return (
    <Link to={`product/${product.id}`}
      className="relative w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm 
      dark:bg-gray-800 dark:border-gray-700 
      hover:shadow-xl hover:-translate-y-2 transform transition-all duration-300 ease-in-out"
    >
      {/* SALE Badge */}
      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded shadow-md">
        15% OFF
      </span>

      {/* Product Image */}
      <img
        className="p-8 rounded-t-lg w-full h-60 object-contain transition-transform duration-300 hover:scale-105"
        src={product.image}
        alt={product.title}
      />

      {/* Product Details */}
      <div className="px-5 pb-5">
        <h5 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white line-clamp-2">
          {product.title}
        </h5>

        {/* Rating */}
        <div className="flex items-center mt-2.5 mb-5">
          <div className="flex items-center space-x-1 rtl:space-x-reverse">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(product.rating?.rate || 0)
                    ? "text-yellow-300"
                    : "text-gray-200 dark:text-gray-600"
                } transition-colors duration-200`}
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
              </svg>
            ))}
          </div>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-sm dark:bg-blue-200 dark:text-blue-800 ms-3">
            {product.rating?.rate || "N/A"}
          </span>
        </div>

        {/* Price Section */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ${discountedPrice}
            </span>
            <span className="line-through text-gray-500 text-sm ml-2">
              ${product.price}
            </span>
          </div>
           <button
            onClick={handleAddToCart}
            className={`font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-300 
              ${
                added
                  ? "bg-green-600 hover:bg-green-700 text-white shadow-md"
                  : "bg-blue-700 hover:bg-blue-800 text-white hover:shadow-lg hover:scale-105"
              }`}
          >
            {added ? "Added ✓" : "view Details"}
            <nav link to="/ProductsDetails" />
            <Link to="/ProductsDetails" />
          </button>
          {/* <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            {added ? (
              "Added ✓"
            ) : (
              <Link to="/ProductDetails" className="text-white">
                View Details
              </Link>
            )}
          </button> */}
        </div>
      </div>
    </Link>
  );
};

export default Card;