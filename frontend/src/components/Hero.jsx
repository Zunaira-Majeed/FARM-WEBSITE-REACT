import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full h-screen">
      {/* Background Video */}
      <video
        className="absolute w-full h-full object-cover"
        autoPlay
        loop
        muted
      >
        <source src="../../public/assets/videos/Amber-Waves-01.mp4" type="video/mp4" />
      </video>

      {/* Overlay Content */}
      <div className="absolute inset-0 bg-opacity-100 flex flex-col items-center justify-center text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-bold">
          Welcome to GreenHarvest Farms
        </h1>
        <p className="mt-4 font-bold text-lg md:text-xl">
          Your Gateway to Sustainable & Smart Farming
        </p>
        <p className="mt-2 font-bold text-base md:text-lg">
          🌾 Fresh Produce | 🚜 Advanced Farming | 🌱 Expert Tips
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <a href="/contact" className="bg-[#548C7B] hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
           Contact Us
          </a>
          <a href="/shop" className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
            Shop Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
