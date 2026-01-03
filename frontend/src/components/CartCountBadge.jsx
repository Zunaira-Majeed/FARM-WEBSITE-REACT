import React, { useEffect, useState } from "react";

const CartCountBadge = ({ size }) => {
  const [totalQuantity, setTotalQuantity] = useState(0);

  useEffect(() => {
    const fetchCartData = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("http://localhost:8000/api/cart-items/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        credentials: "include", // 👈 sometimes needed when cookies or auth involved

        });

        if (!response.ok) {
          throw new Error("Failed to fetch cart items");
        }

        const data = await response.json();
        const total = data.results.reduce((sum, item) => sum + item.quantity, 0);
        setTotalQuantity(total);
      } catch (error) {
        console.error("Cart fetch error:", error);
      }
    };

    fetchCartData();
  }, []);

  return (
    <div
      className={`absolute bg-red-600 text-white text-[8px]
        w-[15px] h-[15px] mobile:w-[18px] mobile:h-[18px]
        -right-[5px] -top-[4px] sm:-right-[5px] sm:-top-[4px]
        rounded-full grid place-items-center ${size}`}
    >
      {totalQuantity}
    </div>
  );
};

export default CartCountBadge;
