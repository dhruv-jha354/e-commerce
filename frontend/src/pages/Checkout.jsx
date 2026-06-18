import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import { toast } from "react-toastify";
import { MapPin, CreditCard, CheckCircle } from "lucide-react";
const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };
  const placeOrderHandler = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const shippingAddress = { address, city, postalCode, country };
      const taxAmount = getCartTotal() * 0.05;
      const totalAmount = getCartTotal() + taxAmount;
      const orderData = {
        orderItems: cartItems.map((item) => ({
          product: item.product._id,
          name: item.product.title,
          quantity: item.quantity,
          price: item.product.price,
        })),
        shippingAddress,
        totalAmount,
      };
      const { data: dbOrder } = await api.post("/orders", orderData);
      const res = await loadRazorpay();
      if (!res) {
        toast.error("Razorpay SDK failed to load. Are you online?");
        setIsProcessing(false);
        return;
      }
      const {
        data: { data: rpOrder },
      } = await api.post("/orders/razorpay", {
        amount: totalAmount.toFixed(2),
      });
      const options = {
        key: "YOUR_RAZORPAY_KEY_ID",
        amount: rpOrder.amount,
        currency: rpOrder.currency,
        name: "EcoShop",
        description: "Test Transaction",
        order_id: rpOrder.id,
        handler: async function (response) {
          try {
            await api.post("/orders/razorpay/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            await api.put(`/orders/${dbOrder._id}/pay`, {
              razorpay_payment_id: response.razorpay_payment_id,
            });
            clearCart();
            toast.success("Order placed successfully!");
            navigate(`/order-success/${dbOrder._id}`);
          } catch (error) {
            toast.error("Payment verification failed");
            console.error(error);
          }
        },
        prefill: { name: user.name, email: user.email },
        theme: { color: "#2563eb" },
      };
      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to place order");
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">
          Checkout
        </h1>{" "}
        <div className="flex flex-col lg:flex-row gap-8">
          {" "}
          <div className="lg:w-2/3">
            {" "}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
              {" "}
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                {" "}
                <MapPin className="mr-2 text-blue-600" /> Shipping
                Information{" "}
              </h2>{" "}
              <form
                id="checkout-form"
                onSubmit={placeOrderHandler}
                className="space-y-4"
              >
                {" "}
                <div>
                  {" "}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>{" "}
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="123 Main St, Apt 4B"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />{" "}
                </div>{" "}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {" "}
                  <div>
                    {" "}
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City
                    </label>{" "}
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="New York"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />{" "}
                  </div>{" "}
                  <div>
                    {" "}
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Postal Code
                    </label>{" "}
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="10001"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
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
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="United States"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />{" "}
                </div>{" "}
              </form>{" "}
            </div>{" "}
          </div>{" "}
          <div className="lg:w-1/3">
            {" "}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sticky top-24">
              {" "}
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                {" "}
                <CreditCard className="mr-2 text-blue-600" /> Order Summary{" "}
              </h2>{" "}
              <div className="space-y-4 max-h-60 overflow-y-auto mb-6 pr-2">
                {" "}
                {cartItems.map((item) => (
                  <div
                    key={item.product._id}
                    className="flex justify-between items-center text-sm"
                  >
                    {" "}
                    <span className="text-gray-600 truncate mr-4">
                      {" "}
                      {item.quantity} x {item.product.title}{" "}
                    </span>{" "}
                    <span className="font-medium text-gray-900">
                      {" "}
                      ${(item.product.price * item.quantity).toFixed(2)}{" "}
                    </span>{" "}
                  </div>
                ))}{" "}
              </div>{" "}
              <div className="border-t border-gray-200 pt-4 space-y-4 mb-6">
                {" "}
                <div className="flex justify-between text-gray-600">
                  {" "}
                  <span>Subtotal</span>{" "}
                  <span className="font-medium text-gray-900">
                    ${getCartTotal().toFixed(2)}
                  </span>{" "}
                </div>{" "}
                <div className="flex justify-between text-gray-600">
                  {" "}
                  <span>Tax (5%)</span>{" "}
                  <span className="font-medium text-gray-900">
                    ${(getCartTotal() * 0.05).toFixed(2)}
                  </span>{" "}
                </div>{" "}
                <div className="border-t border-gray-200 pt-4 flex justify-between">
                  {" "}
                  <span className="text-lg font-bold text-gray-900">
                    Total
                  </span>{" "}
                  <span className="text-2xl font-black text-blue-600">
                    {" "}
                    ${(getCartTotal() * 1.05).toFixed(2)}{" "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                type="submit"
                form="checkout-form"
                disabled={isProcessing}
                className={`w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl flex justify-center items-center text-lg ${isProcessing ? " cursor-not-allowed" : ""}`}
              >
                {" "}
                {isProcessing ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    {" "}
                    <CheckCircle className="mr-2 w-5 h-5" /> Place Order &
                    Pay{" "}
                  </>
                )}{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default Checkout;
