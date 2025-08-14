import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="bg-primary-50">
      <div className="container mx-auto px-6 py-12 md:py-24">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-800 font-serif">
              Little Lemon
            </h1>
            <h3 className="text-3xl text-secondary-600 font-medium">Chicago</h3>
            <p className="text-lg text-gray-700 max-w-lg">
              We are a family owned Mediterranean restaurant, focused on
              traditional recipes served with a modern twist.
            </p>
            <div className="pt-4">
              <Link
                to="/booking"
                className="inline-block bg-secondary-500 hover:bg-secondary-600 text-yellow-400 font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          <div className="md:w-1/2 relative">
            <div className="relative w-full max-w-md mx-auto">
              <img
                src="hero-image.jpeg"
                alt="Mediterranean cuisine at Little Lemon"
                className="rounded-lg shadow-xl w-full h-auto object-cover z-10 relative"
                style={{ maxHeight: "500px" }}
              />
              <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-primary-600 rounded-lg z-0"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
