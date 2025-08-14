import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaTwitter,
} from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-yellow-500/10 text-yellow-500 pt-12 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Restaurant Logo and Description */}
          <div className="md:col-span-1">
            <img src="logo.svg" alt="Little Lemon Logo" className="h-12 mb-4" />
            <p className="text-primary-100 mb-4">
              A family-owned Mediterranean restaurant offering traditional
              recipes with a modern twist.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-yellow-500 hover:text-secondary-400 transition-colors"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="#"
                className="text-yellow-500 hover:text-secondary-400 transition-colors"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="#"
                className="text-yellow-500 hover:text-secondary-400 transition-colors"
              >
                <FaTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-secondary-400">
              Navigation
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-secondary-400 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-secondary-400 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  className="hover:text-secondary-400 transition-colors"
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="hover:text-secondary-400 transition-colors"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-secondary-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-secondary-400">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-secondary-400" />
                <span>123 Lemon Street, Chicago, IL 60601</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3 text-secondary-400" />
                <span>(312) 555-1234</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3 text-secondary-400" />
                <span>info@littlelemon.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-secondary-400">
              Opening Hours
            </h3>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span>11:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>10:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-primary-700 mt-8 pt-6 text-center text-primary-200">
          <p>© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
          <p className="mt-2 text-sm">Designed with ❤️ for food lovers</p>
        </div>
      </div>
    </footer>
  );
};
