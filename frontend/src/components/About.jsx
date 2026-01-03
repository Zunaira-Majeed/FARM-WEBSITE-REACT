import React from "react";

const About = () => {
  return (
    <section className="bg-green-50 py-20 px-6 md:px-12 lg:px-24">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Image Section */}
        <div className="w-full lg:w-1/2">
          <img
            src="../../public/assets/learn-more/AmberWaves-638.webp"
            alt="Farming"
            className="rounded-lg shadow-lg w-full"
          />
        </div>

        {/* Text Content Section */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-4xl font-bold text-[#548C7B]">About GreenHarvest Farms</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Welcome to GreenHarvest Farms, where we are committed to sustainable farming and organic produce.
            Our mission is to provide fresh, healthy, and eco-friendly farm products while promoting sustainable
            agricultural practices. We believe in the power of nature and work closely with the environment
            to bring you the best from our farms.
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Our farm is home to a variety of organically grown vegetables, fruits, and dairy products, ensuring quality
            and freshness in every bite. Join us in our journey towards a greener and healthier future!
          </p>
          <a
            href="/learn-more"
            className="mt-6 inline-block px-6 py-3 bg-[#548C7B] text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
