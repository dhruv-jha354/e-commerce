import React, { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingCart,
  Star,
  ArrowLeft,
  Check,
  AlertCircle,
} from "lucide-react";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import api from "../../services/api";
const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product", error);
        toast.error("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);
  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success("Added to cart!");
  };
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        {" "}
        <div className="flex flex-col md:flex-row gap-8">
          {" "}
          <div className="w-full md:w-1/2 h-96 bg-gray-200 rounded-lg"></div>{" "}
          <div className="w-full md:w-1/2 space-y-4">
            {" "}
            <div className="h-8 bg-gray-200 w-3/4 rounded"></div>{" "}
            <div className="h-6 bg-gray-200 w-1/4 rounded"></div>{" "}
            <div className="h-24 bg-gray-200 w-full rounded"></div>{" "}
            <div className="h-12 bg-gray-200 w-1/3 rounded"></div>{" "}
          </div>{" "}
        </div>{" "}
      </div>
    );
  }
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        {" "}
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Product not found
        </h2>{" "}
        <Link to="/products" className="text-blue-600 hover:underline">
          {" "}
          Return to products{" "}
        </Link>{" "}
      </div>
    );
  }
  return (
    <div className="bg-white min-h-screen">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {" "}
        <Link
          to="/products"
          className="inline-flex items-center text-sm text-gray-500 hover:text-blue-600 mb-6 transition-colors"
        >
          {" "}
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Products{" "}
        </Link>{" "}
        <div className="flex flex-col md:flex-row gap-12">
          {" "}
          {/* Product Image */}{" "}
          <div className="w-full md:w-1/2">
            {" "}
            <div className="rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 p-8">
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
                className="w-full h-auto object-contain max-h-[500px]"
              />{" "}
            </div>{" "}
          </div>{" "}
          {/* Product Info */}{" "}
          <div className="w-full md:w-1/2 flex flex-col">
            {" "}
            <div className="mb-6">
              {" "}
              <p className="text-sm text-blue-600 font-semibold tracking-wide uppercase mb-2">
                {" "}
                {product.category}{" "}
              </p>{" "}
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                {" "}
                {product.name}{" "}
              </h1>{" "}
              <div className="flex items-center mb-4">
                {" "}
                <div className="flex items-center text-yellow-400">
                  {" "}
                  <Star className="h-5 w-5 fill-current" />{" "}
                  <span className="ml-1 text-gray-700 font-medium">
                    {product.rating || 4.5}
                  </span>{" "}
                </div>{" "}
                <span className="mx-4 text-gray-300">|</span>{" "}
                <span className="text-gray-500">
                  {product.numReviews || 0} Reviews
                </span>{" "}
              </div>{" "}
              <p className="text-3xl font-extrabold text-gray-900 mb-6">
                {" "}
                ${product.price.toFixed(2)}{" "}
              </p>{" "}
              <p className="text-gray-600 leading-relaxed mb-6">
                {" "}
                {product.description}{" "}
              </p>{" "}
            </div>{" "}
            <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
              {" "}
              <div className="flex items-center mb-4">
                {" "}
                {product.countInStock > 0 ? (
                  <span className="flex items-center text-green-600 font-medium">
                    {" "}
                    <Check className="h-5 w-5 mr-2" /> In Stock (
                    {product.countInStock} available){" "}
                  </span>
                ) : (
                  <span className="flex items-center text-red-600 font-medium">
                    {" "}
                    <AlertCircle className="h-5 w-5 mr-2" /> Out of Stock{" "}
                  </span>
                )}{" "}
              </div>{" "}
              {product.countInStock > 0 && (
                <div className="flex items-center gap-4">
                  {" "}
                  <div className="flex items-center border border-gray-300 rounded-md bg-white">
                    {" "}
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-l-md transition-colors"
                    >
                      {" "}
                      -{" "}
                    </button>{" "}
                    <span className="px-4 py-2 font-medium border-x border-gray-300 w-12 text-center">
                      {" "}
                      {qty}{" "}
                    </span>{" "}
                    <button
                      onClick={() =>
                        setQty(Math.min(product.countInStock, qty + 1))
                      }
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-r-md transition-colors"
                    >
                      {" "}
                      +{" "}
                    </button>{" "}
                  </div>{" "}
                  <button
                    onClick={handleAddToCart}
                    className="flex-grow btn-primary py-3 text-lg"
                  >
                    {" "}
                    <ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart{" "}
                  </button>{" "}
                </div>
              )}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        {/* Reviews Section */}{" "}
        <div className="mt-16 border-t border-gray-200 pt-10">
          {" "}
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Customer Reviews
          </h2>{" "}
          <div className="bg-gray-50 rounded-xl p-8 text-center border border-gray-100">
            {" "}
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No reviews yet
            </h3>{" "}
            <p className="text-gray-500 mb-4">
              Be the first to review this product.
            </p>{" "}
            {user ? (
              <button className="btn-secondary">Write a Review</button>
            ) : (
              <Link
                to="/login"
                className="text-blue-600 hover:underline font-medium"
              >
                {" "}
                Sign in to write a review{" "}
              </Link>
            )}{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default ProductDetail;
