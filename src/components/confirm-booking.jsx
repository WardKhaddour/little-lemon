import { useEffect, useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiGift,
  FiHome,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";
import { Link as LinkR } from "react-router-dom";

export const ConfirmedBooking = () => {
  const [reservedDetails, setReserveDetails] = useState({
    date: "",
    time: "",
    guests: "",
    occasion: "",
  });

  useEffect(() => {
    const data = localStorage.getItem("booking-info");
    if (data) setReserveDetails(JSON.parse(data));
  }, []);

  const formattedDate = reservedDetails.date
    ? new Date(reservedDetails.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <section className="min-h-screen bg-yellow-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <img
            src="logo.svg"
            alt="Little Lemon Logo"
            className="h-16 mx-auto mb-6"
          />
          <h1 className="text-4xl font-bold text-yellow-800 mb-2">
            Your Reservation is Confirmed!
          </h1>
          <p className="text-xl text-gray-600">
            We look forward to serving you at Little Lemon
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Restaurant Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="hero-image.jpeg"
              alt="Little Lemon Restaurant"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Reservation Details */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Reservation Details
            </h2>

            <div className="space-y-5">
              <div className="flex items-start">
                <FiCalendar
                  className="text-secondary-500 mt-1 mr-4"
                  size={20}
                />
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="text-lg font-medium">
                    {formattedDate || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <FiClock className="text-secondary-500 mt-1 mr-4" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Time</p>
                  <p className="text-lg font-medium">
                    {reservedDetails.time || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <FiUsers className="text-secondary-500 mt-1 mr-4" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Guests</p>
                  <p className="text-lg font-medium">
                    {reservedDetails.guests || "0"}{" "}
                    {reservedDetails.guests === "1" ? "person" : "people"}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <FiGift className="text-secondary-500 mt-1 mr-4" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Occasion</p>
                  <p className="text-lg font-medium">
                    {reservedDetails.occasion || "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-start">
                <FiMapPin className="text-secondary-500 mt-1 mr-4" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-lg font-medium mb-2">
                    Little Lemon, E Chicago LaSalle Street
                    <br />
                    Chicago, Illinois 60602
                  </p>
                  <a
                    href="https://www.google.com/maps"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-yellow-600 hover:text-yellow-800 font-medium"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <LinkR
            to="/"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700 transition-colors duration-300"
          >
            <FiHome className="mr-2" />
            Back to Home
          </LinkR>
        </div>
      </div>
    </section>
  );
};
