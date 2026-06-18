import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingBag, Users } from "lucide-react";
const AdminSidebar = () => {
  const links = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: <LayoutDashboard className="w-5 h-5" />,
      exact: true,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: <Package className="w-5 h-5" />,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: <ShoppingBag className="w-5 h-5" />,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: <Users className="w-5 h-5" />,
    },
  ];
  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] hidden md:block">
      {" "}
      <div className="p-6">
        {" "}
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">
          Admin Panel
        </h2>{" "}
        <nav className="space-y-1">
          {" "}
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.exact}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`
              }
            >
              {" "}
              <span className="mr-3">{link.icon}</span> {link.name}{" "}
            </NavLink>
          ))}{" "}
        </nav>{" "}
      </div>{" "}
    </div>
  );
};
export default AdminSidebar;
