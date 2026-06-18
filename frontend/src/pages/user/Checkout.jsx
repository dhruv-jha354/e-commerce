import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, Truck, CheckCircle } from "lucide-react";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import api from "../../services/api";
const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  useEffect(() => {
    if (cartItems.length === 0 && !success) {
      navigate("/cart");
    }
  }, [cartItems, navigate, success]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress({ ...shippingAddress, [name]: value });
  };
  const placeOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const orderData = {
        orderItems: cartItems.map((item) => ({
          name: item.product.name,
          qty: item.quantity,
          image: item.product.image,
          price: item.product.price,
          product: item.product._id,
        })),
        shippingAddress,
        paymentMethod: "PayPal",
        itemsPrice: getCartTotal(),
        shippingPrice: 0,
        taxPrice: getCartTotal() * 0.1,
        totalPrice: getCartTotal() * 1.1,
      };
      await api.post("/orders", orderData);
      setSuccess(true);
      clearCart();
      toast.success("Order placed successfully!");
    } catch (error) {
      console.error("Failed to place order", error);
      toast.error(error.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };
  if (success) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center min-h-[70vh] flex flex-col justify-center items-center">
        {" "}
        <div className="bg-green-100 p-6 rounded-full mb-6 text-green-600">
          {" "}
          <CheckCircle className="h-16 w-16" />{" "}
        </div>{" "}
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Order Placed!</h2>{" "}
        <p className="text-gray-500 mb-8 max-w-md mx-auto text-lg">
          {" "}
          Thank you for your purchase. We've received your order and will email
          you the tracking details shortly.{" "}
        </p>{" "}
        <button
          onClick={() => navigate("/")}
          className="btn-primary px-8 py-3 text-lg"
        >
          {" "}
          Continue Shopping{" "}
        </button>{" "}
      </div>
    );
  }
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>{" "}
        <div className="flex flex-col lg:flex-row gap-8">
          {" "}
          {/* Form Section */}{" "}
          <div className="lg:w-2/3">
            {" "}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {" "}
              <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center">
                {" "}
                <Truck className="h-5 w-5 text-blue-600 mr-2" />{" "}
                <h2 className="text-lg font-bold text-gray-900">
                  Shipping Address
                </h2>{" "}
              </div>{" "}
              <form
                id="checkout-form"
                onSubmit={placeOrder}
                className="p-6 space-y-6"
              >
                {" "}
                <div>
                  {" "}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Street Address
                  </label>{" "}
                  <input
                    type="text"
                    name="address"
                    required
                    value={shippingAddress.address}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="123 Main St"
                  />{" "}
                </div>{" "}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {" "}
                  <div>
                    {" "}
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City
                    </label>{" "}
                    <input
                      type="text"
                      name="city"
                      required
                      value={shippingAddress.city}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="New York"
                    />{" "}
                  </div>{" "}
                  <div>
                    {" "}
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Postal Code
                    </label>{" "}
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={shippingAddress.postalCode}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="10001"
                    />{" "}
                  </div>{" "}
                </div>{" "}
                <div>
                  {" "}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>{" "}
                  <input
                    type="text"
                    name="country"
                    required
                    value={shippingAddress.country}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="United States"
                  />{" "}
                </div>{" "}
              </form>{" "}
            </div>{" "}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-8">
              {" "}
              <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center">
                {" "}
                <CreditCard className="h-5 w-5 text-blue-600 mr-2" />{" "}
                <h2 className="text-lg font-bold text-gray-900">
                  Payment
                </h2>{" "}
              </div>{" "}
              <div className="p-6">
                {" "}
                <p className="text-gray-600">
                  This is a demo application. No real payment is required.
                </p>{" "}
                <div className="mt-4 p-4 border border-blue-100 bg-blue-50 rounded-md text-blue-700 text-sm">
                  {" "}
                  Clicking "Place Order" will create the order directly.{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* Order Summary */}{" "}
          <div className="lg:w-1/3">
            {" "}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              {" "}
              <h2 className="text-lg font-bold text-gray-900 mb-6">
                Order Summary
              </h2>{" "}
              <ul className="divide-y divide-gray-100 mb-6 max-h-60 overflow-y-auto pr-2">
                {" "}
                {cartItems.map((item) => (
                  <li
                    key={item.product._id}
                    className="py-3 flex justify-between"
                  >
                    {" "}
                    <div className="flex">
                      {" "}
                      <span className="text-gray-600 text-sm">
                        {item.quantity} x{" "}
                      </span>{" "}
                      <span className="text-gray-900 text-sm font-medium ml-2 line-clamp-1">
                        {item.product.name}
                      </span>{" "}
                    </div>{" "}
                    <span className="text-gray-900 text-sm font-medium">
                      {" "}
                      ${(item.product.price * item.quantity).toFixed(2)}{" "}
                    </span>{" "}
                  </li>
                ))}{" "}
              </ul>{" "}
              <div className="space-y-4 mb-6 border-t border-gray-100 pt-4">
                {" "}
                <div className="flex justify-between text-gray-600">
                  {" "}
                  <span>Subtotal</span>{" "}
                  <span>${getCartTotal().toFixed(2)}</span>{" "}
                </div>{" "}
                <div className="flex justify-between text-gray-600">
                  {" "}
                  <span>Shipping</span> <span>Free</span>{" "}
                </div>{" "}
                <div className="flex justify-between text-gray-600">
                  {" "}
                  <span>Tax (10%)</span>{" "}
                  <span>${(getCartTotal() * 0.1).toFixed(2)}</span>{" "}
                </div>{" "}
                <div className="border-t border-gray-200 pt-4 flex justify-between text-xl font-bold text-blue-600">
                  {" "}
                  <span>Total</span>{" "}
                  <span>${(getCartTotal() * 1.1).toFixed(2)}</span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                type="submit"
                form="checkout-form"
                disabled={loading}
                className="w-full btn-primary py-3 text-lg flex items-center justify-center disabled:opacity-50"
              >
                {" "}
                {loading ? "Processing..." : "Place Order"}{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default Checkout;
