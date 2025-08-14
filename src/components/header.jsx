import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="px-12 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img
            src="logo.svg"
            alt="Company Logo"
            className="h-10 w-auto hover:opacity-80 transition-opacity"
          />
        </Link>

        <div className="hidden sm:flex items-center space-x-8">
          <Link
            to="#about"
            className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
          >
            About
          </Link>
          <Link
            to="#menu"
            className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
          >
            Menu
          </Link>
          <Link
            to="#testimonials"
            className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
          >
            Testimonials
          </Link>
        </div>
      </nav>
    </header>
  );
};
