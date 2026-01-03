import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"; // 👈 Import useNavigate

const CheckoutPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [userInfo, setUserInfo] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    shippingAddress: "",
  });

  const token = localStorage.getItem("token");
  const navigate = useNavigate(); // 👈 Initialize navigate

  useEffect(() => {
    if (!token) {
      toast.error("Please login to checkout");
      return;
    }

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUserInfo(JSON.parse(storedUser));
    }

    fetch("http://localhost:8000/api/cart-items/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.results)) {
          setCartItems(data.results);
        } else {
          setCartItems([]);
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch cart items");
      });
  }, [token]);

  const deliveryCharges = 200;
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const totalPrice = subtotal + deliveryCharges;

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    const orderData = {
      phone_number: userInfo.phone,
      city: userInfo.city,
      delivery_address: userInfo.shippingAddress,
      total_price: totalPrice,
      products: cartItems.map((item) => ({
        product: item.product.id,
        quantity: item.quantity,
      })),
    };

    fetch("http://localhost:8000/api/orders/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
      body: JSON.stringify(orderData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Order failed.");
        }
        return res.json();
      })
      .then((data) => {
        toast.success("Order placed successfully!");
        setCartItems([]);
        navigate("/order-success"); // 👈 Redirect to success page
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to place order.");
      });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-6">Checkout</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* 🛒 Cart Items */}
        <div className="md:col-span-1 border rounded p-4 shadow h-fit">
          <h3 className="text-lg font-medium mb-4">Your Cart</h3>
          {cartItems.length === 0 ? (
            <p>No items in cart.</p>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.product.images?.[0]?.image || ""}
                    alt={item.product.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.product.name}</p>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="text-sm font-semibold">
                    Rs. {(item.product.price * item.quantity).toFixed(0)}
                  </div>
                </div>
              ))}
              <div className="border-t pt-3 text-right text-sm space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>Rs. {subtotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges:</span>
                  <span>Rs. {deliveryCharges}</span>
                </div>
                <div className="flex justify-between font-semibold text-base pt-2 border-t">
                  <span>Total:</span>
                  <span>Rs. {totalPrice.toFixed(0)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 📝 Checkout Form */}
        <div className="md:col-span-2 border rounded p-6 shadow">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={userInfo.name}
                placeholder="Full Name"
                onChange={handleChange}
                className="border p-3 rounded w-full"
                required
              />
              <input
                type="text"
                name="phone"
                value={userInfo.phone}
                placeholder="Phone Number"
                onChange={handleChange}
                className="border p-3 rounded w-full"
                required
              />
              <input
                type="email"
                name="email"
                value={userInfo.email}
                placeholder="Email Address"
                onChange={handleChange}
                className="border p-3 rounded w-full"
                required
              />
              <input
                type="text"
                name="city"
                value={userInfo.city}
                placeholder="City"
                onChange={handleChange}
                className="border p-3 rounded w-full"
                required
              />
            </div>

            <textarea
              name="shippingAddress"
              value={userInfo.shippingAddress}
              onChange={handleChange}
              placeholder="Shipping Address"
              className="border p-3 rounded w-full h-24"
              required
            ></textarea>

            <div>
              <h3 className="font-medium mb-2">Select Payment Method:</h3>
              <label className="flex items-center gap-2 mb-2">
                <input type="radio" name="payment" value="cod" defaultChecked />
                Cash on Delivery
              </label>
              {/* <label className="flex items-center gap-2">
                <input type="radio" name="payment" value="card" />
                Jazzcash
              </label> */}
            </div>

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded w-full"
            >
              Confirm Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
