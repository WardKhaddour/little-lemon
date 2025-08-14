import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

export const BookingForm = () => {
  const navigate = useNavigate();
  const times = ["17:00", "18:00", "19:00"];
  const [bookings, setBookings] = useState({
    date: "",
    time: "17:00",
    guests: "",
    occasion: "Birthday",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("booking-info", JSON.stringify(bookings));

    if ((bookings.date, bookings.time, bookings.guests !== "")) {
      console.log(`
      Date: ${bookings.date},
      Time: ${bookings.time},
      Number of Guests: ${bookings.guests},
      Occasion: ${bookings.occasion}`);

      setBookings({
        date: "",
        time: "17:00",
        guests: "",
        occasion: "Birthday",
      });

      navigate("/confirm-booking");
    } else {
      console.log("THERE IS AN ERROR SUBMITTING YOUR FORM");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookings({ ...bookings, [name]: value });
  };

  return (
    <section
      name="reservations"
      className="w-fit mx-auto bg-yellow-50 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl mx-auto">
        <Link
          to="/"
          className="flex items-center text-yellow-600 hover:text-yellow-800 mb-8 w-fit"
        >
          <FiArrowLeft className="mr-2" size={20} />
          <span>Back to Home</span>
        </Link>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-yellow-800">Little Lemon</h2>
          <h3 className="text-xl text-secondary-600">Chicago</h3>
          <h1 className="text-4xl font-bold text-gray-900 mt-4">
            Reserve Your Table
          </h1>
          <p className="mt-2 text-gray-600">
            Experience our Mediterranean flavors in a cozy atmosphere
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-6 sm:p-8"
        >
          {/* DATE */}
          <div className="mb-6">
            <label
              htmlFor="res-date"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Date
            </label>
            <input
              type="date"
              name="date"
              id="res-date"
              value={bookings.date}
              onChange={(e) => {
                setBookings({ ...bookings, date: e.target.value });
              }}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            />
          </div>

          {/* TIME */}
          <div className="mb-6">
            <label
              htmlFor="res-time"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Time
            </label>
            <select
              id="res-time"
              name="time"
              value={bookings.time}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            >
              {times.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          {/* NUMBER OF GUESTS */}
          <div className="mb-6">
            <label
              htmlFor="guests"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Number of Guests
            </label>
            <input
              type="number"
              placeholder="1-20"
              min="1"
              max="20"
              id="guests"
              name="guests"
              value={bookings.guests}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            />
          </div>

          {/* OCCASION */}
          <div className="mb-8">
            <label
              htmlFor="occasion"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Occasion
            </label>
            <select
              id="occasion"
              value={bookings.occasion}
              name="occasion"
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            >
              <option value="Birthday">Birthday</option>
              <option value="Engagement">Engagement</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Wedding">Wedding</option>
            </select>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full bg-secondary-500 hover:bg-secondary-600 text-yellow-500 font-bold py-3 px-4 rounded-md shadow-md hover:shadow-lg transition-all duration-300"
          >
            Confirm Reservation
          </button>
        </form>
      </div>
    </section>
  );
};
