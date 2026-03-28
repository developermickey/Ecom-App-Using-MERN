import React from "react";
import Logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <NavLink className="flex items-center gap-2 mb-4" to="/">
              <div className="relative h-14 w-48">
                <img
                  alt="NcertKart"
                  loading="lazy"
                  decoding="async"
                  data-nimg="fill"
                  className="object-contain"
                  src={Logo}
                />
              </div>
            </NavLink>
            <p className="text-gray-600 max-w-md">
              Your trusted destination for quality educational books. Discover a
              world of knowledge with our curated collection of NCERT and
              reference books.
            </p>
          </div>

          <div>
            <h3 className="text-brand-navy font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/"
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/books"
                >
                  Browse Books
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/cart"
                >
                  Cart
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/track-order"
                >
                  Track Order
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/contact"
                >
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-brand-navy font-semibold mb-4">Policies</h3>
            <ul className="space-y-2">
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/privacy-policy"
                >
                  Privacy Policy
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/terms-conditions"
                >
                  Terms &amp; Conditions
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/return-and-refund"
                >
                  Return &amp; Refund
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-gray-600 hover:text-brand-teal transition-colors"
                  to="/shipping-policy"
                >
                  Shipping Policy
                </NavLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-brand-navy font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-mail h-4 w-4 text-brand-teal"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <NavLink
                  to="mailto:info@ncertkart.com"
                  className="hover:text-brand-teal transition-colors"
                >
                  info@ncertkart.com
                </NavLink>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-phone h-4 w-4 text-brand-teal"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <NavLink
                  to="tel:+917880404042"
                  className="hover:text-brand-teal transition-colors"
                >
                  +91 7880404042
                </NavLink>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-map-pin h-4 w-4 text-brand-teal mt-0.5"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-center md:text-left">
              © 2026 NcertKart. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <NavLink
                className="text-gray-500 hover:text-brand-teal transition-colors"
                to="/privacy-policy"
              >
                Privacy Policy
              </NavLink>
              <span className="text-gray-400">|</span>
              <NavLink
                className="text-gray-500 hover:text-brand-teal transition-colors"
                to="/terms-conditions"
              >
                Terms &amp; Conditions
              </NavLink>
              <span className="text-gray-400">|</span>
              <NavLink
                className="text-gray-500 hover:text-brand-teal transition-colors"
                to="/return-and-refund"
              >
                Return &amp; Refund
              </NavLink>
              <span className="text-gray-400">|</span>
              <NavLink
                className="text-gray-500 hover:text-brand-teal transition-colors"
                to="/shipping-policy"
              >
                Shipping Policy
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
