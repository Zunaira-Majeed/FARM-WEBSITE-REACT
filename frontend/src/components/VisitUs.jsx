const VisitUs = () => {
  return (
    <section
      className="relative h-[500px] flex items-center justify-center text-white px-6 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('../../public/assets/learn-more/AmberWaves-573.jpg')",
      }}
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Content */}
      <div className="relative max-w-4xl text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Visit Us</h2>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Farm & Market */}
          <div className="bg-black bg-opacity-50 p-6 rounded-lg shadow-lg">
            <h3 className="text-lg sm:text-xl font-bold">FARM & MARKET</h3>
            <p className="mt-2 font-semibold">
              367 Main Street, Amagansett, NY 11930
            </p>
            <p className="mt-2">Open Sun-Thur: 8 AM - 4 PM</p>
            <p>Fri-Sat: 8 AM - 5 PM</p>
            <p>Kitchen Mon-Sat: 8 AM - 3 PM | Sun: 8 AM - 2 PM</p>
          </div>

          {/* East Hampton Farm Shop */}
          <div className="bg-black bg-opacity-50 p-6 rounded-lg shadow-lg">
            <h3 className="text-lg sm:text-xl font-bold">
              EAST HAMPTON FARM SHOP
            </h3>
            <p className="mt-2 font-semibold">
              64 Park Place, East Hampton, NY 11937
            </p>
            <p className="mt-2">Open Mon-Sat: 8 AM - 4 PM</p>
            <p>Sun: 8 AM - 3 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitUs;
