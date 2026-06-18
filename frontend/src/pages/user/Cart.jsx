import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from "lucide-react";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getCartCount,
  } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleCheckout = () => {
    if (!user) {
      navigate("/login?redirect=/checkout");
    } else {
      navigate("/checkout");
    }
  };
  if (cartItems.length === 0) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center py-16 px-4 transition-colors duration-300">
        {" "}
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 p-10 text-center animate-slide-up">
          {" "}
          <div className="bg-blue-50 dark:bg-blue-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            {" "}
            <ShoppingBag className="h-12 w-12 text-blue-400 dark:text-blue-500" />{" "}
          </div>{" "}
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
            Your cart is empty
          </h2>{" "}
          <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
            {" "}
            Looks like you haven't added anything to your cart yet. Browse our
            premium products and find something you love.{" "}
          </p>{" "}
          <Link
            to="/products"
            className="btn-primary w-full py-3.5 text-lg rounded-xl flex items-center justify-center group"
          >
            {" "}
            Start Shopping{" "}
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />{" "}
          </Link>{" "}
        </div>{" "}
      </div>
    );
  }
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-10 transition-colors duration-300">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
          {" "}
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {" "}
            Shopping Cart{" "}
            <span className="text-blue-500 font-medium">
              ({getCartCount()} items)
            </span>{" "}
          </h1>{" "}
        </div>{" "}
        <div className="flex flex-col lg:flex-row gap-8">
          {" "}
          {/* Cart Items */}{" "}
          <div className="lg:w-2/3">
            {" "}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors duration-300">
              {" "}
              <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                {" "}
                {cartItems.map((item) => (
                  <li
                    key={item.product._id}
                    className="p-6 flex flex-col sm:flex-row hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
                  >
                    {" "}
                    <div className="flex-shrink-0 w-28 h-28 bg-gray-100 dark:bg-gray-900 rounded-xl overflow-hidden mb-4 sm:mb-0 relative group">
                      {" "}
                      <img
                        src={
                          item.product.image ||
                          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop"
                        }
                        alt={item.product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />{" "}
                    </div>{" "}
                    <div className="sm:ml-6 flex-1 flex flex-col justify-between">
                      {" "}
                      <div className="flex justify-between items-start">
                        {" "}
                        <div className="pr-4">
                          {" "}
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 leading-snug">
                            {" "}
                            <Link
                              to={`/product/${item.product._id}`}
                              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              {item.product.name}
                            </Link>{" "}
                          </h3>{" "}
                          <p className="mt-1.5 text-sm font-medium text-gray-500 dark:text-gray-400">
                            {item.product.category}
                          </p>{" "}
                        </div>{" "}
                        <p className="text-xl font-black text-blue-600 dark:text-blue-400 whitespace-nowrap">
                          {" "}
                          $
                          {(item.product.price * item.quantity).toFixed(2)}{" "}
                        </p>{" "}
                      </div>{" "}
                      <div className="flex items-center justify-between mt-6">
                        {" "}
                        <div className="flex items-center bg-gray-100 dark:bg-gray-900 rounded-lg p-1 border border-gray-200 dark:border-gray-700">
                          {" "}
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product._id,
                                item.quantity - 1,
                              )
                            }
                            disabled={item.quantity <= 1}
                            className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white rounded-md disabled: disabled:hover:bg-transparent transition-all"
                          >
                            {" "}
                            <Minus size={16} />{" "}
                          </button>{" "}
                          <span className="w-10 text-center text-sm font-bold dark:text-white">
                            {" "}
                            {item.quantity}{" "}
                          </span>{" "}
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product._id,
                                item.quantity + 1,
                              )
                            }
                            disabled={
                              item.quantity >= item.product.countInStock
                            }
                            className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white rounded-md disabled: disabled:hover:bg-transparent transition-all"
                          >
                            {" "}
                            <Plus size={16} />{" "}
                          </button>{" "}
                        </div>{" "}
                        <button
                          onClick={() => removeFromCart(item.product._id)}
                          className="flex items-center text-rose-500 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 px-3 py-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors font-medium text-sm"
                          aria-label="Remove item"
                        >
                          {" "}
                          <Trash2 className="h-4 w-4 mr-1.5" /> Remove{" "}
                        </button>{" "}
                      </div>{" "}
                    </div>{" "}
                  </li>
                ))}{" "}
              </ul>{" "}
            </div>{" "}
          </div>{" "}
          {/* Order Summary */}{" "}
          <div className="lg:w-1/3">
            {" "}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 sticky top-28 transition-colors duration-300">
              {" "}
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">
                Order Summary
              </h2>{" "}
              <div className="space-y-4 mb-8">
                {" "}
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  {" "}
                  <span>Subtotal</span>{" "}
                  <span className="font-medium">
                    ${getCartTotal().toFixed(2)}
                  </span>{" "}
                </div>{" "}
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  {" "}
                  <span>Shipping estimate</span>{" "}
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">
                    Free
                  </span>{" "}
                </div>{" "}
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  {" "}
                  <span>
                    Tax estimate{" "}
                    <span className="text-xs text-gray-400">(10%)</span>
                  </span>{" "}
                  <span className="font-medium">
                    ${(getCartTotal() * 0.1).toFixed(2)}
                  </span>{" "}
                </div>{" "}
                <div className="border-t border-dashed border-gray-200 dark:border-gray-700 pt-4 mt-4 flex justify-between items-center">
                  {" "}
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    Order Total
                  </span>{" "}
                  <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
                    ${(getCartTotal() * 1.1).toFixed(2)}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                onClick={handleCheckout}
                className="w-full btn-primary py-4 text-lg flex items-center justify-center rounded-xl shadow-lg shadow-blue-500/20 group"
              >
                {" "}
                Proceed to Checkout{" "}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />{" "}
              </button>{" "}
              <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
                {" "}
                Secure checkout powered by Stripe{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default Cart;
