import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Card";

const Gallery = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]); // store added products

  // Fetch all products
  const getAllProducts = async () => {
    try {
      const response = await axios.get(
        import.meta.env.VITE_API_URL || "https://fakestoreapi.com/products"
      );

      // Apply 15% discount to each product
      const discountedProducts = response.data.map((item) => ({
        ...item,
        discountedPrice: (item.price * 0.85).toFixed(2), // 15% off
      }));

      setProducts(discountedProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  // Handle Add to Cart
  const handleAddToCart = (productId) => {
    if (cart.includes(productId)) {
      // If already in cart, remove it (toggle)
      setCart(cart.filter((id) => id !== productId));
    } else {
      // Add to cart
      setCart([...cart, productId]);
    }
  };

  return (
    <div className="py-12 px-12">
      {products.length === 0 ? (
        <h1 className="text-3xl text-center font-semibold text-gray-700">
          No Products Found
        </h1>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              isInCart={cart.includes(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
