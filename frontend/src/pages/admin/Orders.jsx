import React, { useState, useEffect } from "react";
import { Eye, CheckCircle, Clock } from "lucide-react";
import api from "../../services/api";
import { toast } from "react-toastify";
const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchOrders = async () => {
    try {
      const { data } = await api.get("/orders");
      setOrders(data);
    } catch (error) {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchOrders();
  }, []);
  const handleUpdateStatus = async (id, isDelivered) => {
    try {
      await api.put(`/orders/${id}/deliver`, { isDelivered });
      toast.success("Order status updated");
      fetchOrders();
    } catch (error) {
      toast.error("Failed to update order status");
    }
  };
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {" "}
      <div className="flex justify-between items-center mb-8">
        {" "}
        <h1 className="text-2xl font-bold text-gray-900">Manage Orders</h1>{" "}
      </div>{" "}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {" "}
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading orders...</div>
        ) : (
          <div className="overflow-x-auto">
            {" "}
            <table className="min-w-full divide-y divide-gray-200">
              {" "}
              <thead className="bg-gray-50">
                {" "}
                <tr>
                  {" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>{" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>{" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>{" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>{" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>{" "}
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>{" "}
                </tr>{" "}
              </thead>{" "}
              <tbody className="bg-white divide-y divide-gray-200">
                {" "}
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50">
                    {" "}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {order._id.substring(0, 8)}...
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {order.user?.name || "Unknown User"}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {" "}
                      {new Date(order.createdAt).toLocaleDateString()}{" "}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {" "}
                      ${order.totalPrice.toFixed(2)}{" "}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {" "}
                      {order.isDelivered ? (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {" "}
                          Delivered{" "}
                        </span>
                      ) : (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          {" "}
                          Pending{" "}
                        </span>
                      )}{" "}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {" "}
                      {!order.isDelivered ? (
                        <button
                          onClick={() => handleUpdateStatus(order._id, true)}
                          className="text-green-600 hover:text-green-900 mr-3 flex items-center inline-flex"
                          title="Mark as Delivered"
                        >
                          {" "}
                          <CheckCircle className="h-5 w-5" />{" "}
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUpdateStatus(order._id, false)}
                          className="text-yellow-600 hover:text-yellow-900 mr-3 flex items-center inline-flex"
                          title="Mark as Pending"
                        >
                          {" "}
                          <Clock className="h-5 w-5" />{" "}
                        </button>
                      )}{" "}
                    </td>{" "}
                  </tr>
                ))}{" "}
              </tbody>{" "}
            </table>{" "}
          </div>
        )}{" "}
      </div>{" "}
    </div>
  );
};
export default Orders;
