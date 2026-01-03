import React from "react";

const farmingTips = [
  {
    title: "Soil Preparation",
    description:
      "Healthy crops start with healthy soil. Test the pH and add compost or manure to improve soil fertility.",
    image: "https://plus.unsplash.com/premium_photo-1678509112838-3412ba938a52?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Crop Selection",
    description:
      "Choose crops based on your region’s climate, season, and soil type for better yield.",
    image: "https://images.unsplash.com/photo-1677126578861-2f12377c671b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Irrigation Management",
    description:
      "Use drip or sprinkler irrigation methods to save water and improve crop health.",
    image: "https://plus.unsplash.com/premium_photo-1661875241767-7a587c5b9718?q=80&w=2105&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Pest Control",
    description:
      "Adopt natural methods like neem oil and crop rotation to control pests without harmful chemicals.",
    image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=1992&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Harvesting",
    description:
      "Harvest at the right time for best quality and market value. Handle produce gently to avoid damage.",
    image: "https://plus.unsplash.com/premium_photo-1664910890705-aa85aed70160?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const FarmingGuide = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl md:text-4xl font-bold text-green-700 text-center mb-10">
        🌾 Farming Guide for Beginners
      </h1>

      <div className="grid gap-8 md:grid-cols-2">
        {farmingTips.map((tip, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-2xl shadow hover:shadow-md transition duration-300"
          >
            <img
              src={tip.image}
              alt={tip.title}
              className="w-full h-48 object-cover rounded-t-2xl"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-green-800 mb-2">
                {tip.title}
              </h3>
              <p className="text-gray-600">{tip.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-500 text-sm">
          Need help? Contact our expert farming support team anytime.
        </p>
      </div>
    </div>
  );
};

export default FarmingGuide;
