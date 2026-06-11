import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function About() {
  return (
    <>
      <Header />

      <section className="bg-gradient-to-r from-blue-900 to-blue-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">About Blue Stay</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Your trusted destination for discovering and booking comfortable,
            affordable, and memorable hotel stays.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">
              Welcome to Blue Stay Hotel Booking
            </h2>

            <p className="text-gray-700 leading-8 mb-6">
              Blue Stay Hotel Booking is a modern platform designed to connect
              travelers with the perfect accommodation. Whether you're planning
              a family vacation, business trip, weekend getaway, or special
              occasion, we make finding and booking hotels simple, secure, and
              convenient.
            </p>

            <p className="text-gray-700 leading-8 mb-8">
              Our platform offers a wide range of hotels, detailed property
              information, transparent pricing, and a seamless booking
              experience. We are committed to helping guests find the ideal stay
              while empowering hotel owners to showcase their properties to a
              broader audience.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mt-10">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-2xl font-semibold text-blue-800 mb-3">
                  Our Vision
                </h3>
                <p className="text-gray-700">
                  To become the most trusted and preferred hotel booking
                  platform by delivering exceptional travel experiences through
                  innovation, reliability, and customer satisfaction.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-2xl font-semibold text-blue-800 mb-3">
                  Our Mission
                </h3>
                <p className="text-gray-700">
                  To simplify hotel booking, provide accurate information,
                  support hotel businesses, and ensure a smooth and secure
                  experience for every traveler.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-3xl font-bold text-center text-blue-800 mb-8">
                Why Choose Blue Stay?
              </h3>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white border border-blue-100 p-6 rounded-xl shadow-sm">
                  <h4 className="font-semibold text-lg mb-2">
                    Easy Booking
                  </h4>
                  <p className="text-gray-600">
                    Fast and hassle-free hotel reservations anytime, anywhere.
                  </p>
                </div>

                <div className="bg-white border border-blue-100 p-6 rounded-xl shadow-sm">
                  <h4 className="font-semibold text-lg mb-2">
                    Trusted Hotels
                  </h4>
                  <p className="text-gray-600">
                    Explore verified hotels with detailed information and
                    amenities.
                  </p>
                </div>

                <div className="bg-white border border-blue-100 p-6 rounded-xl shadow-sm">
                  <h4 className="font-semibold text-lg mb-2">
                    Secure Experience
                  </h4>
                  <p className="text-gray-600">
                    Enjoy secure bookings and reliable customer support.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-gray-700 italic">
                "Every journey deserves a comfortable stay. Blue Stay helps you
                find the perfect accommodation for unforgettable experiences."
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;