import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  CreditCard,
  Tag,
  TrendingUp,
  ShoppingBag,
} from "lucide-react";
import api from "../../services/api";
import ProductCard from "../../components/ProductCard";
const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products");
        const allProducts = data.products || data || [];
        setFeaturedProducts(allProducts.slice(0, 4));
        setTrendingProducts(
          [...allProducts].sort((a, b) => b.rating - a.rating).slice(0, 4),
        );
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  const categories = [
    {
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80",
    },
    {
      name: "Clothing",
      image:
        "https://images.unsplash.com/photo-1489987707023-af6153676e2c?w=400&q=80",
    },
    {
      name: "Home",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80",
    },
    {
      name: "Sports",
      image:
        "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&q=80",
    },
    {
      name: "Beauty",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80",
    },
    {
      name: "Toys",
      image:
        "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=400&q=80",
    },
    {
      name: "Books",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    },
    {
      name: "Grocery",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80",
    },
  ];
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {" "}
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-50 to-white dark:from-gray-900 dark:to-black transition-colors duration-300">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 animate-fade-in">
          <div className="md:w-2/3">
            <span className="inline-block py-1.5 px-4 rounded-full bg-blue-100/50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800 text-sm font-semibold mb-6">
              ✨ Spring Collection 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-gray-900 dark:text-white drop-shadow-md dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              Elevate Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-200 drop-shadow-lg">
                Lifestyle
              </span>{' '}
              With ShopVibe
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl font-medium">
              Discover premium products curated just for you. From high-end
              electronics to comfortable apparel, we've got everything you
              need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-400 dark:hover:to-blue-500 text-white px-8 py-3.5 rounded-full font-bold text-lg inline-flex items-center justify-center transition-all shadow-lg shadow-blue-500/30 dark:shadow-blue-900/20 hover:scale-105 active:scale-95"
              >
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/products?category=Electronics"
                className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 px-8 py-3.5 rounded-full font-bold text-lg inline-flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm"
              >
                Explore Tech
              </Link>
            </div>
          </div>
        </div>
      </section>{" "}
      {/* Features Section */}{" "}
      <section className="py-12 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
        {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {" "}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {" "}
            <div className="flex items-center p-4 group">
              {" "}
              <div className="flex-shrink-0 bg-blue-50 dark:bg-blue-900/30 p-4 rounded-2xl mr-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-all">
                {" "}
                <Truck className="h-6 w-6" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Free Shipping
                </h3>{" "}
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  On orders over $100
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className="flex items-center p-4 group">
              {" "}
              <div className="flex-shrink-0 bg-blue-50 dark:bg-blue-900/30 p-4 rounded-2xl mr-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-all">
                {" "}
                <ShieldCheck className="h-6 w-6" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Secure Payment
                </h3>{" "}
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  100% secure checkout
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className="flex items-center p-4 group">
              {" "}
              <div className="flex-shrink-0 bg-blue-50 dark:bg-blue-900/30 p-4 rounded-2xl mr-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-all">
                {" "}
                <CreditCard className="h-6 w-6" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Easy Returns
                </h3>{" "}
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  30 day return policy
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className="flex items-center p-4 group">
              {" "}
              <div className="flex-shrink-0 bg-blue-50 dark:bg-blue-900/30 p-4 rounded-2xl mr-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-all">
                {" "}
                <Tag className="h-6 w-6" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Member Discounts
                </h3>{" "}
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Up to 20% off for members
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* Categories Section */}{" "}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {" "}
          <div className="text-center mb-12">
            {" "}
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
              Shop by Category
            </h2>{" "}
            <p className="text-gray-500 dark:text-gray-400 mt-3 text-lg">
              Find exactly what you're looking for
            </p>{" "}
          </div>{" "}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {" "}
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                to={`/products?category=${cat.name}`}
                className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300"
              >
                {" "}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />{" "}
                <div className="absolute inset-0 bg-gray-900/60 group-hover:bg-gray-900/40 transition-colors duration-300"></div>{" "}
                <div className="absolute bottom-6 left-6 right-6">
                  {" "}
                  <h3 className="text-2xl font-bold text-white mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {cat.name}
                  </h3>{" "}
                  <span className="text-white/0 group-hover:text-white/90 text-sm flex items-center transition-all duration-300 opacity-0 group-hover:opacity-100">
                    {" "}
                    Explore{" "}
                    <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />{" "}
                  </span>{" "}
                </div>{" "}
              </Link>
            ))}{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* Featured Products */}{" "}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
        {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {" "}
          <div className="flex justify-between items-end mb-8 border-b border-gray-100 dark:border-gray-700 pb-4">
            {" "}
            <div className="flex items-center">
              {" "}
              <div className="bg-blue-100 dark:bg-blue-900/40 p-2.5 rounded-xl mr-4">
                {" "}
                <ShoppingBag className="h-6 w-6 text-blue-600 dark:text-blue-400" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  New Arrivals
                </h2>{" "}
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Latest additions to our store
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <Link
              to="/products"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium flex items-center bg-blue-50 dark:bg-blue-900/20 px-5 py-2.5 rounded-full transition-colors"
            >
              {" "}
              View all <ArrowRight className="ml-2 h-4 w-4" />{" "}
            </Link>{" "}
          </div>{" "}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {" "}
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-96"
                >
                  {" "}
                  <div className="bg-gray-200 dark:bg-gray-700 h-56 rounded-xl mb-4"></div>{" "}
                  <div className="bg-gray-200 dark:bg-gray-700 h-6 w-3/4 mb-2 rounded"></div>{" "}
                  <div className="bg-gray-200 dark:bg-gray-700 h-4 w-1/2 mb-4 rounded"></div>{" "}
                  <div className="bg-gray-200 dark:bg-gray-700 h-10 w-full rounded"></div>{" "}
                </div>
              ))}{" "}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {" "}
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}{" "}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
              {" "}
              <p className="text-gray-500 dark:text-gray-400">
                No products found. Run the seeder to populate data.
              </p>{" "}
            </div>
          )}{" "}
        </div>{" "}
      </section>{" "}
      {/* Promotional Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-900 dark:to-blue-800 mx-4 sm:mx-6 lg:mx-8 rounded-3xl mb-16 relative overflow-hidden shadow-2xl shadow-blue-600/20 dark:shadow-none transition-colors duration-300">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between z-10">
          {" "}
          <div className="mb-8 md:mb-0 md:w-2/3 text-center md:text-left">
            {" "}
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              {" "}
              Summer Sale is Here!{" "}
            </h2>{" "}
            <p className="text-blue-100 text-lg md:text-xl max-w-xl font-light">
              {" "}
              Get up to <span className="font-bold text-white">50% off</span> on
              selected items. Upgrade your wardrobe and home with our exclusive
              summer collection.{" "}
            </p>{" "}
          </div>{" "}
          <div className="md:w-1/3 flex justify-center md:justify-end">
            {" "}
            <Link
              to="/products"
              className="bg-white text-blue-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700 px-10 py-4 rounded-full font-bold text-lg shadow-xl transition-all transform hover:scale-105 active:scale-95"
            >
              {" "}
              Claim Discount Now{" "}
            </Link>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* Trending Products */}{" "}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
        {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {" "}
          <div className="flex justify-between items-end mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
            {" "}
            <div className="flex items-center">
              {" "}
              <div className="bg-orange-100 dark:bg-orange-900/30 p-2.5 rounded-xl mr-4">
                {" "}
                <TrendingUp className="h-6 w-6 text-orange-600 dark:text-orange-400" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  Trending Now
                </h2>{" "}
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Top rated products by our customers
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {" "}
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-96"
                >
                  {" "}
                  <div className="bg-gray-200 dark:bg-gray-700 h-56 rounded-xl mb-4"></div>{" "}
                  <div className="bg-gray-200 dark:bg-gray-700 h-6 w-3/4 mb-2 rounded"></div>{" "}
                  <div className="bg-gray-200 dark:bg-gray-700 h-4 w-1/2 mb-4 rounded"></div>{" "}
                  <div className="bg-gray-200 dark:bg-gray-700 h-10 w-full rounded"></div>{" "}
                </div>
              ))}{" "}
            </div>
          ) : trendingProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {" "}
              {trendingProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}{" "}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-dashed border-gray-200 dark:border-gray-700">
              {" "}
              <p className="text-gray-500 dark:text-gray-400">
                No trending products found.
              </p>{" "}
            </div>
          )}{" "}
        </div>{" "}
      </section>{" "}
    </div>
  );
};
export default Home;
