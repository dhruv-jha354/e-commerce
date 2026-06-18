import React from "react";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {" "}
          <div className="col-span-1 md:col-span-1">
            {" "}
            <Link
              to="/"
              className="text-2xl font-bold text-blue-400 tracking-tighter mb-4 block"
            >
              {" "}
              ShopVibe{" "}
            </Link>{" "}
            <p className="text-gray-400 text-sm mb-4">
              {" "}
              Your one-stop destination for modern, high-quality products. We
              bring the best to your doorstep.{" "}
            </p>{" "}
          </div>{" "}
          <div>
            {" "}
            <h3 className="text-lg font-semibold mb-4 text-gray-200">
              Shop
            </h3>{" "}
            <ul className="space-y-2 text-sm text-gray-400">
              {" "}
              <li>
                <Link
                  to="/products"
                  className="hover:text-blue-400 transition-colors"
                >
                  All Products
                </Link>
              </li>{" "}
              <li>
                <Link
                  to="/products?category=Electronics"
                  className="hover:text-blue-400 transition-colors"
                >
                  Electronics
                </Link>
              </li>{" "}
              <li>
                <Link
                  to="/products?category=Clothing"
                  className="hover:text-blue-400 transition-colors"
                >
                  Clothing
                </Link>
              </li>{" "}
              <li>
                <Link
                  to="/products?category=Home"
                  className="hover:text-blue-400 transition-colors"
                >
                  Home & Kitchen
                </Link>
              </li>{" "}
            </ul>{" "}
          </div>{" "}
          <div>
            {" "}
            <h3 className="text-lg font-semibold mb-4 text-gray-200">
              Customer Service
            </h3>{" "}
            <ul className="space-y-2 text-sm text-gray-400">
              {" "}
              <li>
                <Link
                  to="/profile"
                  className="hover:text-blue-400 transition-colors"
                >
                  My Account
                </Link>
              </li>{" "}
              <li>
                <Link
                  to="/profile"
                  className="hover:text-blue-400 transition-colors"
                >
                  Order History
                </Link>
              </li>{" "}
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Shipping & Returns
                </a>
              </li>{" "}
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  FAQ
                </a>
              </li>{" "}
            </ul>{" "}
          </div>{" "}
          <div>
            {" "}
            <h3 className="text-lg font-semibold mb-4 text-gray-200">
              Newsletter
            </h3>{" "}
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get special offers, free giveaways, and
              once-in-a-lifetime deals.
            </p>{" "}
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              {" "}
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-l-md text-gray-900 focus:outline-none"
              />{" "}
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-md transition-colors"
              >
                {" "}
                Subscribe{" "}
              </button>{" "}
            </form>{" "}
          </div>{" "}
        </div>{" "}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          {" "}
          <p>
            &copy; {new Date().getFullYear()} ShopVibe. All rights reserved.
          </p>{" "}
          <div className="flex space-x-4 mt-4 md:mt-0">
            {" "}
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>{" "}
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </footer>
  );
};
export default Footer;
