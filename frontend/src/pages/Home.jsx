import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, ShieldCheck, Truck } from "lucide-react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products?pageNumber=1");
        setFeaturedProducts(data.products.slice(0, 4));
      } catch (error) {
        console.error("Error fetching featured products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div className="flex flex-col min-h-screen">
      {" "}
      {/* Hero Section */}{" "}
      <div className="relative bg-blue-600 overflow-hidden">
        {" "}
        <div className="absolute inset-0 ">
          {" "}
          <svg
            className="h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {" "}
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />{" "}
          </svg>{" "}
        </div>{" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative py-24 lg:py-32 flex flex-col md:flex-row items-center">
          {" "}
          <div className="md:w-1/2 text-white z-10 mb-10 md:mb-0">
            {" "}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
              {" "}
              Next Generation <br />{" "}
              <span className="text-blue-400">Shopping Experience</span>{" "}
            </h1>{" "}
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-lg">
              {" "}
              Discover the latest trends in electronics, fashion, and home
              goods. Premium quality guaranteed.{" "}
            </p>{" "}
            <div className="flex space-x-4">
              {" "}
              <Link
                to="/products"
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full transition-colors flex items-center shadow-lg hover:shadow-xl"
              >
                {" "}
                Shop Now <ArrowRight className="ml-2 w-5 h-5" />{" "}
              </Link>{" "}
            </div>{" "}
          </div>{" "}
          <div className="md:w-1/2 flex justify-center z-10">
            {" "}
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Hero"
              className="rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 w-full max-w-md object-cover h-64 md:h-96"
            />{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Features */}{" "}
      <div className="bg-white py-12">
        {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {" "}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {" "}
            <div className="flex items-center p-6 bg-blue-50 rounded-xl">
              {" "}
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                {" "}
                <Truck className="w-8 h-8 text-blue-600" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h3 className="font-bold text-gray-900 text-lg">
                  Free Shipping
                </h3>{" "}
                <p className="text-gray-600 text-sm">
                  On orders over $100
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className="flex items-center p-6 bg-green-50 rounded-xl">
              {" "}
              <div className="bg-green-100 p-3 rounded-full mr-4">
                {" "}
                <ShieldCheck className="w-8 h-8 text-green-600" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h3 className="font-bold text-gray-900 text-lg">
                  Secure Payment
                </h3>{" "}
                <p className="text-gray-600 text-sm">
                  100% secure checkout
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className="flex items-center p-6 bg-blue-50 rounded-xl">
              {" "}
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                {" "}
                <Zap className="w-8 h-8 text-blue-600" />{" "}
              </div>{" "}
              <div>
                {" "}
                <h3 className="font-bold text-gray-900 text-lg">
                  Fast Delivery
                </h3>{" "}
                <p className="text-gray-600 text-sm">
                  Get it within 2-3 days
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Categories */}{" "}
      <div className="py-16 bg-gray-50">
        {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {" "}
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Shop by Category
          </h2>{" "}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {" "}
            {["Electronics", "Clothing", "Books", "Home"].map((cat) => (
              <Link
                key={cat}
                to={`/products?category=${cat}`}
                className="group relative overflow-hidden rounded-xl shadow-md h-48 flex items-center justify-center bg-gray-800"
              >
                {" "}
                <img
                  src={`https://source.unsplash.com/400x300/?${cat.toLowerCase()}`}
                  alt={cat}
                  className="absolute inset-0 w-full h-full object-cover group-hover: transition-opacity duration-300"
                />{" "}
                <h3 className="relative text-2xl font-bold text-white tracking-wider z-10">
                  {cat}
                </h3>{" "}
              </Link>
            ))}{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Featured Products */}{" "}
      <div className="py-16 bg-white">
        {" "}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {" "}
          <div className="flex justify-between items-end mb-8">
            {" "}
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Products
            </h2>{" "}
            <Link
              to="/products"
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              {" "}
              View All <ArrowRight className="ml-1 w-4 h-4" />{" "}
            </Link>{" "}
          </div>{" "}
          {loading ? (
            <div className="flex justify-center py-12">
              {" "}
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>{" "}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {" "}
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}{" "}
            </div>
          )}{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default Home;
