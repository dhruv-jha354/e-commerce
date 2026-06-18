import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { toast } from "react-toastify";
const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);
  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    toast.success("Added to cart!");
  };
  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };
  return (
    <Link 
      to={`/product/${product._id}`}
      className="group card flex flex-col h-full rounded-2xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
    >
      {" "}
      {/* Wishlist Button */}{" "}
      <button
        onClick={handleToggleWishlist}
        className="absolute top-3 right-3 z-10 p-2.5 bg-white dark:bg-gray-800 backdrop-blur-md rounded-full shadow-sm hover:bg-white dark:hover:bg-gray-800 transition-all duration-200 hover:scale-110 active:scale-95"
      >
        {" "}
        <Heart
          size={18}
          className={`${isInWishlist(product._id) ? "fill-rose-500 text-rose-500" : "text-gray-400 hover:text-rose-500 dark:text-gray-300 dark:hover:text-rose-400"} transition-colors duration-200`}
        />{" "}
      </button>{" "}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 dark:bg-gray-900 rounded-t-2xl">
        {" "}
        <img
          src={
            product.image ||
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop"
          }
          alt={product.name}
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop";
          }}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />{" "}
        {product.countInStock === 0 && (
          <div className="absolute inset-0 bg-gray-900 backdrop-blur-sm flex items-center justify-center">
            {" "}
            <span className="text-white font-bold px-4 py-2 bg-red-500/90 rounded-full shadow-lg text-sm">
              Out of Stock
            </span>{" "}
          </div>
        )}{" "}
      </div>{" "}
      <div className="p-5 flex flex-col flex-grow bg-white dark:bg-gray-800 rounded-b-2xl border-t-0">
        {" "}
        <div className="flex justify-between items-start mb-2 gap-2">
          {" "}
          <h3 className="text-base font-bold text-gray-900 dark:text-white line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {" "}
            {product.name}{" "}
          </h3>{" "}
        </div>{" "}
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
          {" "}
          <div className="flex items-center bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded text-amber-600 dark:text-amber-400 font-medium mr-2">
            {" "}
            <Star className="h-3.5 w-3.5 fill-current mr-1" />{" "}
            {product.rating || 4.5}{" "}
          </div>{" "}
          <span className="text-xs">
            ({product.numReviews || 0} reviews)
          </span>{" "}
        </div>{" "}
        <div className="mt-auto flex items-center justify-between">
          {" "}
          <span className="text-xl font-black text-blue-600 dark:text-blue-400">
            ${product.price.toFixed(2)}
          </span>{" "}
          <button
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            className={`p-2.5 rounded-full flex items-center justify-center transition-all duration-300 ${product.countInStock === 0 ? "bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500" : "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-white shadow-sm hover:shadow-md hover:shadow-blue-500/20 active:scale-95"}`}
            title={product.countInStock === 0 ? "Out of Stock" : "Add to Cart"}
          >
            {" "}
            <ShoppingCart className="h-5 w-5" />{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </Link>
  );
};
export default ProductCard;
