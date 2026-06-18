import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, ShoppingCart, ArrowLeft, Truck, Shield } from "lucide-react";
import api from "../services/api";
import { CartContext } from "../context/CartContext";
const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useContext(CartContext);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error(error);
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);
  const handleAddToCart = () => {
    addToCart(product, qty);
  };
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        {" "}
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>{" "}
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen">
        <h2 className="text-2xl font-bold text-red-600 mb-4">{error}</h2>
        <Link to="/products" className="btn-primary">Back to Products</Link>
      </div>
    );
  }
  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <Link
          to="/products"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 font-medium"
        >
          {" "}
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Products{" "}
        </Link>{" "}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          {" "}
          {/* Image Gallery */}{" "}
          <div className="md:w-1/2 p-8 bg-gray-100 flex justify-center items-center">
            {" "}
            <img
              src={
                product.image || "https://via.placeholder.com/600"
              }
              alt={product.name}
              className="w-full max-w-md object-contain rounded-lg hover:scale-105 transition-transform duration-500"
            />{" "}
          </div>{" "}
          {/* Product Info */}{" "}
          <div className="md:w-1/2 p-8 lg:p-12">
            {" "}
            <div className="text-sm text-blue-600 font-semibold uppercase tracking-widest mb-2">
              {" "}
              {product.category}{" "}
            </div>{" "}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              {" "}
              {product.name}{" "}
            </h1>{" "}
            <div className="flex items-center mb-6">
              {" "}
              <div className="flex text-yellow-400">
                {" "}
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? "fill-current" : "text-gray-300"}`}
                  />
                ))}{" "}
              </div>{" "}
              <span className="text-gray-500 ml-3 text-sm">
                {" "}
                ({product.numReviews} reviews){" "}
              </span>{" "}
            </div>{" "}
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {" "}
              {product.description}{" "}
            </p>{" "}
            <div className="flex items-end mb-8">
              {" "}
              <span className="text-4xl font-black text-gray-900">
                ${product.price?.toFixed(2)}
              </span>{" "}
              {product.countInStock > 0 ? (
                <span className="ml-4 px-3 py-1 bg-green-100 text-green-800 text-sm font-semibold rounded-full">
                  In Stock
                </span>
              ) : (
                <span className="ml-4 px-3 py-1 bg-red-100 text-red-800 text-sm font-semibold rounded-full">
                  Out of Stock
                </span>
              )}{" "}
            </div>{" "}
            {product.countInStock > 0 && (
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {" "}
                <div className="flex items-center border border-gray-300 rounded-lg">
                  {" "}
                  <button
                    onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                    className="px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors"
                  >
                    {" "}
                    -{" "}
                  </button>{" "}
                  <span className="px-4 py-3 font-semibold text-gray-900 border-x border-gray-300">
                    {qty}
                  </span>{" "}
                  <button
                    onClick={() => setQty(qty < product.countInStock ? qty + 1 : qty)}
                    className="px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors"
                  >
                    {" "}
                    +{" "}
                  </button>{" "}
                </div>{" "}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex justify-center items-center shadow-lg hover:shadow-xl"
                >
                  {" "}
                  <ShoppingCart className="mr-2 w-5 h-5" /> Add to Cart{" "}
                </button>{" "}
              </div>
            )}{" "}
            <div className="border-t border-gray-200 pt-6 mt-6 grid grid-cols-2 gap-4">
              {" "}
              <div className="flex items-center text-gray-600">
                {" "}
                <Truck className="w-5 h-5 mr-3 text-blue-500" />{" "}
                <span className="text-sm font-medium">
                  Free Delivery over $100
                </span>{" "}
              </div>{" "}
              <div className="flex items-center text-gray-600">
                {" "}
                <Shield className="w-5 h-5 mr-3 text-green-500" />{" "}
                <span className="text-sm font-medium">
                  1 Year Warranty
                </span>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default ProductDetails;
