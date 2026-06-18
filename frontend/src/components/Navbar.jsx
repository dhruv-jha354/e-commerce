import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  LogOut,
  Search,
  Menu,
  X,
  Heart,
  Sun,
  Moon,
} from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { ThemeContext } from "../context/ThemeContext";
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { getCartCount } = useContext(CartContext);
  const { getWishlistCount } = useContext(WishlistContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const firstName = user?.name?.split(" ")[0] || "User";
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
      setIsMenuOpen(false);
    }
  };
  const handleLogout = () => {
    logout();
    navigate("/login");
    setIsMenuOpen(false);
  };
  return (
    <nav className="glass sticky top-0 z-50 transition-colors duration-300">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <div className="flex justify-between h-16 items-center">
          {" "}
          {/* Logo */}{" "}
          <Link
            to="/"
            className="text-2xl font-black bg-clip-text text-transparent bg-blue-600 hover:scale-105 transition-transform duration-200"
          >
            {" "}
            ShopVibe{" "}
          </Link>{" "}
          {/* Search */}{" "}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex w-1/3 lg:w-1/2 relative group"
          >
            {" "}
            <input
              type="text"
              placeholder="Search premium products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-2.5 bg-gray-100/80 dark:bg-gray-800 border-transparent rounded-full focus:bg-white dark:focus:bg-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-inner transition-all duration-300 text-sm dark:text-white"
            />{" "}
            <button className="absolute right-2 top-1.5 p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
              {" "}
              <Search size={18} />{" "}
            </button>{" "}
          </form>{" "}
          {/* Desktop Nav */}{" "}
          <div className="hidden md:flex items-center space-x-6">
            {" "}
            <Link
              to="/products"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
            >
              Explore
            </Link>{" "}
            {/* Theme Toggle */}{" "}
            <button
              onClick={toggleTheme}
              className="text-gray-500 hover:text-amber-500 dark:text-gray-400 dark:hover:text-amber-400 transition-colors"
              title="Toggle Theme"
            >
              {" "}
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}{" "}
            </button>{" "}
            <Link
              to="/wishlist"
              className="relative text-gray-500 hover:text-rose-500 dark:text-gray-400 dark:hover:text-rose-400 transition-colors"
              title="Wishlist"
            >
              {" "}
              <Heart size={20} />{" "}
              {getWishlistCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-fade-in shadow-sm">
                  {" "}
                  {getWishlistCount()}{" "}
                </span>
              )}{" "}
            </Link>{" "}
            <Link
              to="/cart"
              className="relative text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
              title="Cart"
            >
              {" "}
              <ShoppingCart size={20} />{" "}
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-fade-in shadow-sm">
                  {" "}
                  {getCartCount()}{" "}
                </span>
              )}{" "}
            </Link>{" "}
            {/* User Section */}{" "}
            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
                {" "}
                <Link
                  to={user.role === "admin" ? "/admin" : "/profile"}
                  className="flex items-center text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium text-sm"
                >
                  {" "}
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mr-2 shadow-md">
                    {" "}
                    <User size={16} />{" "}
                  </div>{" "}
                  <span className="hidden lg:block">{firstName}</span>{" "}
                </Link>{" "}
                <button
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                  title="Logout"
                >
                  {" "}
                  <LogOut size={18} />{" "}
                </button>{" "}
              </div>
            ) : (
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
                {" "}
                <Link
                  to="/login"
                  className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium text-sm transition-colors"
                >
                  Login
                </Link>{" "}
                <Link
                  to="/register"
                  className="btn-primary py-1.5 px-4 text-sm rounded-full"
                >
                  Sign Up
                </Link>{" "}
              </div>
            )}{" "}
          </div>{" "}
          {/* Mobile Toggle */}{" "}
          <div className="md:hidden flex items-center gap-4">
            {" "}
            <button
              onClick={toggleTheme}
              className="text-gray-500 dark:text-gray-400"
            >
              {" "}
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}{" "}
            </button>{" "}
            <Link
              to="/cart"
              className="relative text-gray-500 dark:text-gray-400"
            >
              {" "}
              <ShoppingCart size={20} />{" "}
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {" "}
                  {getCartCount()}{" "}
                </span>
              )}{" "}
            </Link>{" "}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-500 dark:text-gray-400"
            >
              {" "}
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Mobile Menu */}{" "}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800 p-4 space-y-4 shadow-lg animate-slide-up">
          {" "}
          <form onSubmit={handleSearch}>
            {" "}
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 dark:text-white"
            />{" "}
          </form>{" "}
          <div className="flex flex-col space-y-3">
            {" "}
            <Link
              to="/products"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-700 dark:text-gray-300 font-medium px-2 py-1"
            >
              {" "}
              Explore Products{" "}
            </Link>{" "}
            <Link
              to="/wishlist"
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-700 dark:text-gray-300 font-medium px-2 py-1 flex items-center justify-between"
            >
              {" "}
              <span>Wishlist</span>{" "}
              {getWishlistCount() > 0 && (
                <span className="bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 py-0.5 px-2 rounded-full text-xs font-bold">
                  {getWishlistCount()}
                </span>
              )}{" "}
            </Link>{" "}
          </div>{" "}
          {user ? (
            <div className="flex flex-col space-y-2 mt-4 border-t dark:border-gray-800 pt-4">
              {" "}
              <Link
                to="/profile"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-700 dark:text-gray-300 font-medium px-2 py-2 flex items-center bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                {" "}
                <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center mr-3">
                  {" "}
                  <User size={12} />{" "}
                </div>{" "}
                {firstName}'s Profile{" "}
              </Link>{" "}
              <button
                onClick={handleLogout}
                className="text-left text-red-600 dark:text-red-400 font-medium px-2 py-2 flex items-center hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                {" "}
                <LogOut size={18} className="mr-3" /> Logout{" "}
              </button>{" "}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 mt-4 border-t dark:border-gray-800 pt-4">
              {" "}
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="btn-secondary w-full"
              >
                Login
              </Link>{" "}
              <Link
                to="/register"
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary w-full"
              >
                Sign Up
              </Link>{" "}
            </div>
          )}{" "}
        </div>
      )}{" "}
    </nav>
  );
};
export default Navbar;
