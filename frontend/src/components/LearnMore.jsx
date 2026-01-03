import React from "react";

const LearnMore = () => {
  return (
    <div className="bg-green-50 text-gray-800">
      {/* Header */}
      {/* <header className="bg-[#548C7B] text-white  py-4 text-center text-2xl font-bold">
        Learn More About GreenHarvest Farms
      </header> */}

      {/* Mission Section */}
      <section className="container mx-auto py-12 px-6 text-center">
        <h2 className="text-4xl font-bold text-[#548C7B]">Our Mission</h2>
        <p className="mt-4 text-lg text-gray-700">
          At GreenHarvest Farms, we are dedicated to sustainable and
          eco-friendly farming. Our goal is to provide fresh, organic produce
          while preserving nature’s balance. We believe that agriculture is not
          just about growing crops—it’s about nurturing the land, ensuring soil
          health, and using innovative, environmentally friendly techniques to
          support long-term sustainability. Our farm follows a zero-waste
          policy, utilizing natural composting methods and water conservation
          techniques to minimize environmental impact. With years of experience
          and a passion for green farming, we ensure that every product we grow
          is free from harmful chemicals and packed with essential nutrients. We
          partner with local farmers and agricultural experts to bring the
          latest sustainable practices to our farm, benefiting not just our land
          but also the wider farming community.
        </p>
        <img
          src="../../public/assets/learn-more/farmers.webp"
          alt="Farm Image"
          className="mt-6 mx-auto rounded-lg shadow-lg w-full max-w-[600px]"
        />
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-12 px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl font-semibold text-[#548C7B]">
              Why Choose Us?
            </h3>
            <ul className="mt-4 space-y-3 text-lg text-gray-700">
              <li>🌱 100% Organic and Fresh Produce</li>
              <li>🌾 Sustainable and Eco-Friendly Farming</li>
              <li>🚜 Advanced Agricultural Techniques</li>
              <li>📦 Farm-to-Table Delivery</li>
              <li>💚 Commitment to Quality and Health</li>
            </ul>
          </div>
          <div className="flex justify-center">
            <img
              src="../../public/assets/learn-more/IMG_9915_1_0a996a3f-fa61-420e-ad67-88ba5bc270d5.webp"
              alt="Fresh Produce"
              className="rounded-lg shadow-lg w-full max-w-[400px] h-auto"
            />
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="py-12 px-6 text-center bg-green-50 flex flex-col items-center">
        <h3 className="text-3xl font-semibold text-[#548C7B]">Get Involved</h3>
        <p className="mt-4 text-lg text-gray-700">
          We believe in community-driven agriculture. Join us for farm visits,
          volunteer programs, and more!
        </p>
        <a href="tel:03017924296" className="mt-8 px-6 py-3 bg-[#548C7B] text-white rounded-lg text-lg font-semibold hover:bg-green-800 transition duration-300">
          Join Us
        </a>
      </section>

      {/* Footer */}
      {/* <footer className="bg-[#548C7B] text-white py-6 text-center">
        <p>&copy; 2025 GreenHarvest Farms. All rights reserved.</p>
      </footer> */}
    </div>
  );
};

export default LearnMore;
