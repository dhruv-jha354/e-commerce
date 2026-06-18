import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowLeft } from "lucide-react";
import { WishlistContext } from "../../context/WishlistContext";
import ProductCard from "../../components/ProductCard";
const Wishlist = () => {
  const { wishlist } = useContext(WishlistContext);
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <div className="flex items-center mb-8">
          {" "}
          <Heart className="h-8 w-8 text-red-500 fill-red-500 mr-3" />{" "}
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>{" "}
        </div>{" "}
        {wishlist.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
            {" "}
            <div className="mx-auto w-24 h-24 bg-red-50 text-red-400 rounded-full flex items-center justify-center mb-6">
              {" "}
              <Heart className="h-12 w-12" />{" "}
            </div>{" "}
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your wishlist is empty
            </h2>{" "}
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              {" "}
              You haven't added any products to your wishlist yet. Explore our
              products and save your favorites!{" "}
            </p>{" "}
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              {" "}
              <ArrowLeft className="h-5 w-5 mr-2" /> Continue Shopping{" "}
            </Link>{" "}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {" "}
            {wishlist.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}{" "}
          </div>
        )}{" "}
      </div>{" "}
    </div>
  );
};
export default Wishlist;
