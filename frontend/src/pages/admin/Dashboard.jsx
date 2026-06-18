import React, { useState, useEffect } from "react";
import { Users, Package, ShoppingBag, DollarSign } from "lucide-react";
import api from "../../services/api";
const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/admin/stats").catch(async () => {
          const usersRes = await api.get("/users");
          const productsRes = await api.get("/products");
          const ordersRes = await api.get("/orders");
          return {
            data: {
              totalUsers: usersRes.data.length || 0,
              totalProducts:
                productsRes.data.products?.length ||
                productsRes.data.length ||
                0,
              totalOrders: ordersRes.data.length || 0,
              totalRevenue:
                ordersRes.data.reduce(
                  (acc, order) => acc + order.totalPrice,
                  0,
                ) || 0,
            },
          };
        });
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);
  const statCards = [
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: <DollarSign className="h-8 w-8 text-green-500" />,
      bg: "bg-green-50",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: <ShoppingBag className="h-8 w-8 text-blue-500" />,
      bg: "bg-blue-50",
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: <Package className="h-8 w-8 text-blue-500" />,
      bg: "bg-blue-50",
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: <Users className="h-8 w-8 text-blue-500" />,
      bg: "bg-blue-50",
    },
  ];
  if (loading) {
    return (
      <div className="p-8">
        {" "}
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Dashboard Overview
        </h1>{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {" "}
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="animate-pulse bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-32"
            ></div>
          ))}{" "}
        </div>{" "}
      </div>
    );
  }
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {" "}
      <h1 className="text-2xl font-bold text-gray-900 mb-8">
        Dashboard Overview
      </h1>{" "}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {" "}
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center"
          >
            {" "}
            <div className={`p-4 rounded-full ${stat.bg} mr-4`}>
              {" "}
              {stat.icon}{" "}
            </div>{" "}
            <div>
              {" "}
              <p className="text-sm font-medium text-gray-500">
                {stat.title}
              </p>{" "}
              <p className="text-2xl font-bold text-gray-900">
                {stat.value}
              </p>{" "}
            </div>{" "}
          </div>
        ))}{" "}
      </div>{" "}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        {" "}
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Welcome to Admin Panel
        </h2>{" "}
        <p className="text-gray-600 mb-4">
          {" "}
          Use the sidebar on the left to navigate through the admin dashboard.
          You can manage products, view and update orders, and manage
          users.{" "}
        </p>{" "}
      </div>{" "}
    </div>
  );
};
export default Dashboard;
