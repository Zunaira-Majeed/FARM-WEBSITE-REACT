// OrderSuccessPage.jsx
import React from "react";
import { Link } from "react-router-dom";

const OrderSuccessPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-6">
      <h2 className="text-3xl font-bold text-green-600 mb-4">🎉 Order Placed Successfully!</h2>
      <p className="text-lg text-gray-700 mb-6">
        Thank you for your order. We’ll contact you shortly for confirmation.
      </p>
      <Link
        to="/"
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default OrderSuccessPage;
