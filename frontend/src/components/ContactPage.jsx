import React from "react";

const ContactPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-green-700 text-center mb-10">Contact Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* 📞 Contact Information */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-2">🌾 Our Farm Office</h2>
            <p className="text-gray-700">
              Next Step Farming Solutions<br />
              Green Valley Road, Near Agri Market<br />
              Multan, Punjab, Pakistan
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-2">📞 Phone</h2>
            <p className="text-gray-700">+92 312 1234567</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-2">📧 Email</h2>
            <p className="text-gray-700">support@nextstepfarming.com</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-2">🕒 Working Hours</h2>
            <p className="text-gray-700">Monday to Saturday: 8:00 AM – 6:00 PM</p>
            <p className="text-gray-700">Sunday: Closed</p>
          </div>
        </div>

        {/* 🗺️ Image or Map */}
        <div className="rounded-lg overflow-hidden shadow-lg border">
          <img
            src="https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Our farm location"
            className="w-full h-80 object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
