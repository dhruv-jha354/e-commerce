import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } =
    useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const checkoutHandler = () => {
    if (!user) {
      navigate("/login?redirect=checkout");
    } else {
      navigate("/checkout");
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      {" "}
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">
        Shopping Cart
      </h1>{" "}
      {cartItems.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          {" "}
          <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
            {" "}
            <ShoppingBag className="w-12 h-12 text-blue-500" />{" "}
          </div>{" "}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Your cart is empty
          </h2>{" "}
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Looks like you haven't added anything to your cart yet. Browse our
            products and find something you love!
          </p>{" "}
          <Link
            to="/products"
            className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors inline-block shadow-md hover:shadow-lg"
          >
            {" "}
            Start Shopping{" "}
          </Link>{" "}
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {" "}
          {/* Cart Items */}{" "}
          <div className="lg:w-2/3">
            {" "}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {" "}
              <ul className="divide-y divide-gray-200">
                {" "}
                {cartItems.map((item) => (
                  <li
                    key={item.product._id}
                    className="p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 hover:bg-gray-50 transition-colors"
                  >
                    {" "}
                    <img
                      src={
                        item.product.images?.[0]?.url ||
                        "https://via.placeholder.com/150"
                      }
                      alt={item.product.title}
                      className="w-24 h-24 object-contain rounded-lg bg-gray-100 p-2"
                    />{" "}
                    <div className="flex-1 text-center sm:text-left">
                      {" "}
                      <Link
                        to={`/products/${item.product._id}`}
                        className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1"
                      >
                        {" "}
                        {item.product.title}{" "}
                      </Link>{" "}
                      <p className="text-gray-500 text-sm mt-1">
                        {item.product.category}
                      </p>{" "}
                      <div className="mt-4 flex items-center justify-center sm:justify-start gap-4">
                        {" "}
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          {" "}
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product._id,
                                item.quantity - 1,
                              )
                            }
                            className="px-3 py-1 text-gray-600 hover:bg-gray-200 rounded-l-lg"
                            disabled={item.quantity <= 1}
                          >
                            {" "}
                            -{" "}
                          </button>{" "}
                          <span className="px-4 py-1 text-sm font-medium border-x border-gray-300">
                            {item.quantity}
                          </span>{" "}
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product._id,
                                item.quantity + 1,
                              )
                            }
                            className="px-3 py-1 text-gray-600 hover:bg-gray-200 rounded-r-lg"
                            disabled={item.quantity >= item.product.stock}
                          >
                            {" "}
                            +{" "}
                          </button>{" "}
                        </div>{" "}
                        <button
                          onClick={() => removeFromCart(item.product._id)}
                          className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
                          title="Remove item"
                        >
                          {" "}
                          <Trash2 className="w-5 h-5" />{" "}
                        </button>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="text-right font-bold text-xl text-gray-900">
                      {" "}
                      ${(item.product.price * item.quantity).toFixed(2)}{" "}
                    </div>{" "}
                  </li>
                ))}{" "}
              </ul>{" "}
            </div>{" "}
          </div>{" "}
          {/* Order Summary */}{" "}
          <div className="lg:w-1/3">
            {" "}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              {" "}
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>{" "}
              <div className="space-y-4 mb-6">
                {" "}
                <div className="flex justify-between text-gray-600">
                  {" "}
                  <span>
                    Subtotal (
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}{" "}
                    items)
                  </span>{" "}
                  <span className="font-medium text-gray-900">
                    ${getCartTotal().toFixed(2)}
                  </span>{" "}
                </div>{" "}
                <div className="flex justify-between text-gray-600">
                  {" "}
                  <span>Shipping</span>{" "}
                  <span className="font-medium text-green-600">Free</span>{" "}
                </div>{" "}
                <div className="flex justify-between text-gray-600">
                  {" "}
                  <span>Tax (estimated)</span>{" "}
                  <span className="font-medium text-gray-900">
                    ${(getCartTotal() * 0.05).toFixed(2)}
                  </span>{" "}
                </div>{" "}
                <div className="border-t border-gray-200 pt-4 flex justify-between">
                  {" "}
                  <span className="text-lg font-bold text-gray-900">
                    Total
                  </span>{" "}
                  <span className="text-2xl font-black text-gray-900">
                    {" "}
                    ${(getCartTotal() * 1.05).toFixed(2)}{" "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                onClick={checkoutHandler}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl flex justify-center items-center text-lg"
              >
                {" "}
                Proceed to Checkout <ArrowRight className="ml-2 w-5 h-5" />{" "}
              </button>{" "}
              <div className="mt-6 text-center text-sm text-gray-500 flex flex-col items-center gap-2">
                {" "}
                <p>Secure checkout powered by Razorpay</p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>
      )}{" "}
    </div>
  );
};
export default Cart;
