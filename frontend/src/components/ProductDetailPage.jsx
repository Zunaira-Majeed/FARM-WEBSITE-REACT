import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // 👈 navigate import kia
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate(); // 👈 navigate hook use kia
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch product details from the API
    fetch(`http://localhost:8000/api/products/${id}/`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.id) {
          setProduct(data); // Set the product data
        } else {
          setError("Product not found.");
        }
      })
      .catch((err) => {
        setError("Failed to load product");
        console.error(err); // Log the error for debugging
      });
  }, [id]);

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token"); // 👈 yahan token get kia
    console.log("Token saved to localStorage:",token); // Print token in console
    // if (!token) {
    //   // 👈 agar token nahi hai to login page par bhej do
    //   toast.error("Please login to add to cart");
    //   navigate("/login");
    //   return;
    // }

    try {
      // API request to add product to the cart
      const response = await fetch("http://localhost:8000/api/cart-items/", {
        method: "POST",
        headers: {
          // Authorization: `Bearer ${token}`,
          "Content-Type": "application/json", 
        },
        credentials: "include", // 👈 sometimes needed when cookies or auth involved
        body: JSON.stringify({
          product_id: product.id,
          quantity: 1,
        }), // Send the product id and quantity
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("API Error Response:", errorData); // <-- important
        throw new Error("Failed to add to cart");
      }

      toast.success("Product added to cart!");
      navigate("/cart"); // 👈 Agar successfully add ho gaya to cart page par le jao
    } catch (err) {
      console.error(err);
      toast.error("Error adding product to cart");
    }
  };

  if (error) return <p className="text-center">{error}</p>;
  if (!product) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-6 grid md:grid-cols-2 gap-8">
      <div className="space-y-4">
        {/* Display product images */}
        {product.images && product.images.length > 0 ? (
          product.images.map((img, idx) => (
            <img
              key={idx}
              src={img.image}
              alt={`${product.name} ${idx + 1}`}
              className="w-full h-60 object-cover rounded"
            />
          ))
        ) : (
          <img
            // src="https://via.placeholder.com/300"
            alt="placeholder"
            className="w-full h-60 object-cover rounded"
          />
        )}
      </div>
      <div className="space-y-4">
        {/* Display product details */}
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-gray-600">{product.product_description}</p>
        <p className="text-lg font-bold">Price: Rs {product.price}</p>
        <p className="text-green-600">In Stock: {product.stock}</p>
        <button
          onClick={handleAddToCart}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetailPage;
