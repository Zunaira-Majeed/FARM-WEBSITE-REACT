import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    // if (!token) {
    //   toast.error("Please login to view cart");
    //   navigate("/login");
    //   return;
    // }

    fetch("http://localhost:8000/api/cart-items/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized or failed to fetch cart");
        return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data.results)) {
          setCartItems(data.results);
        } else {
          setCartItems([]);
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch cart");
      });
  }, []);

  // ✅ Total Price Calculation
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  // ✅ Delete Item
  const handleDelete = async (itemId) => {
    try {
      const res = await fetch(`http://localhost:8000/api/cart-items/${itemId}/`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include", // 👈 sometimes needed when cookies or auth involved

      });

      if (res.ok) {
        toast.success("Item removed from cart");
        setCartItems(cartItems.filter((item) => item.id !== itemId));
      } else {
        toast.error("Failed to delete item");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Error removing item");
    }
  };

  // ✅ Update Quantity
  const updateQuantity = async (item, newQuantity) => {
    if (newQuantity < 1) {
      handleDelete(item.id);
      return;
    }

    if (newQuantity > item.product.stock) {
      toast.warn(`Not enough items available. Only ${item.product.stock} left.`);
      return;
    }

    try {
      const res = await fetch(`http://localhost:8000/api/cart-items/${item.id}/`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        credentials: "include", // 👈 sometimes needed when cookies or auth involved

        body: JSON.stringify({ quantity: newQuantity }),
      });

      if (res.ok) {
        const updatedItem = await res.json();
        setCartItems((prev) =>
          prev.map((i) => (i.id === item.id ? updatedItem : i))
        );
      } else {
        toast.error("Failed to update quantity");
      }
    } catch (error) {
      console.error("Quantity update error:", error);
      toast.error("Error updating quantity");
    }
  };

  // ✅ Checkout Placeholder
  const handleCheckout = () => {
    toast.success("Proceeding to checkout...");
    navigate("/checkout"); // navigate directly to checkout page
    // Aap yahan /checkout route par navigate kara sakti hain
  };

  if (error) return <p className="text-center">{error}</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border p-4 rounded shadow"
            >
              <div className="flex items-center gap-4">
                {/* Product Image */}
                {item.product.images && item.product.images.length > 0 ? (
                  <img
                    src={item.product.images[0].image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gray-200 rounded" />
                )}
                <div>
                  <h3 className="font-medium">{item.product.name}</h3>
                  <p className="text-sm text-gray-500">Stock: {item.product.stock}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {/* Quantity Controls */}
                <button
                  onClick={() => updateQuantity(item, item.quantity - 1)}
                  className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                >
                  ➖
                </button>
                <span className="min-w-[24px] text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item, item.quantity + 1)}
                  className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                >
                  ➕
                </button>
              </div>

              <div className="flex items-center gap-6">
                <div className="font-bold">Rs. {item.product.price}</div>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}

          <div className="mt-6 border-t pt-4 flex justify-between items-center">
            <h3 className="text-xl font-semibold">Total:</h3>
            <p className="text-xl font-bold">${totalPrice.toFixed(2)}</p>
          </div>

          <button
            onClick={handleCheckout}
            className="bg-blue-600 text-white px-6 py-3 mt-4 rounded hover:bg-blue-700 w-full"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default CartPage;
