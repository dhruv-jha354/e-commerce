import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom"; // Shared Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminSidebar from "./components/AdminSidebar";
import ProtectedRoute from "./components/ProtectedRoute"; // User Pages
import Home from "./pages/user/Home";
import ProductList from "./pages/user/ProductList";
import ProductDetail from "./pages/user/ProductDetail";
import Cart from "./pages/user/Cart";
import Checkout from "./pages/user/Checkout";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import ForgotPassword from "./pages/user/ForgotPassword";
import Profile from "./pages/user/Profile";
import Wishlist from "./pages/user/Wishlist"; // Admin Pages
import Dashboard from "./pages/admin/Dashboard";
import Products from "./pages/admin/Products";
import Orders from "./pages/admin/Orders";
import Users from "./pages/admin/Users"; // Layouts
const UserLayout = () => (
  <div className="flex flex-col min-h-screen">
    {" "}
    <Navbar />{" "}
    <main className="flex-grow">
      {" "}
      <Outlet />{" "}
    </main>{" "}
    <Footer />{" "}
  </div>
);
const AdminLayout = () => (
  <div className="flex flex-col min-h-screen bg-gray-50">
    {" "}
    <Navbar />{" "}
    <div className="flex flex-grow">
      {" "}
      <AdminSidebar />{" "}
      <main className="flex-grow overflow-x-hidden">
        {" "}
        <Outlet />{" "}
      </main>{" "}
    </div>{" "}
  </div>
);
function App() {
  return (
    <Router>
      {" "}
      <Routes>
        {" "}
        {/* User Routes (Public) */}{" "}
        <Route element={<UserLayout />}>
          {" "}
          <Route path="/" element={<Home />} />{" "}
          <Route path="/products" element={<ProductList />} />{" "}
          <Route path="/product/:id" element={<ProductDetail />} />{" "}
          <Route path="/cart" element={<Cart />} />{" "}
          <Route path="/wishlist" element={<Wishlist />} />{" "}
          <Route path="/login" element={<Login />} />{" "}
          <Route path="/register" element={<Register />} />{" "}
          <Route path="/forgot-password" element={<ForgotPassword />} />{" "}
          {/* User Routes (Protected) */}{" "}
          <Route element={<ProtectedRoute />}>
            {" "}
            <Route path="/checkout" element={<Checkout />} />{" "}
            <Route path="/profile" element={<Profile />} />{" "}
          </Route>{" "}
        </Route>{" "}
        {/* Admin Routes (Protected) */}{" "}
        <Route element={<ProtectedRoute adminOnly={true} />}>
          {" "}
          <Route path="/admin" element={<AdminLayout />}>
            {" "}
            <Route index element={<Dashboard />} />{" "}
            <Route path="products" element={<Products />} />{" "}
            <Route path="orders" element={<Orders />} />{" "}
            <Route path="users" element={<Users />} />{" "}
          </Route>{" "}
        </Route>{" "}
      </Routes>{" "}
    </Router>
  );
}
export default App;
