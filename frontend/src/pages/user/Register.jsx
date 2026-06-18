import React, { useState, useContext, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import {
  Eye,
  EyeOff,
  UserPlus,
  Mail,
  Lock,
  User as UserIcon,
  ArrowRight,
} from "lucide-react";
const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  useEffect(() => {
    if (user) {
      navigate(redirect);
    }
  }, [user, navigate, redirect]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setIsSubmitting(true);
    const result = await register(name, email, password);
    if (result.success) {
      toast.success("Registration successful!");
      navigate(redirect);
    } else {
      toast.error(result.message);
    }
    setIsSubmitting(false);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      {" "}
      {/* Decorative Background Elements */}{" "}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-500/20 dark:bg-blue-600/20 rounded-full blur-3xl"></div>{" "}
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-blue-500/20 dark:bg-blue-600/20 rounded-full blur-3xl"></div>{" "}
      <div className="max-w-md w-full glass-card p-10 z-10 animate-slide-up">
        {" "}
        <div className="text-center mb-8">
          {" "}
          <div className="bg-blue-100 dark:bg-blue-900/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner transform -rotate-12 hover:rotate-0 transition-transform duration-300">
            {" "}
            <UserPlus className="h-8 w-8 text-blue-600 dark:text-blue-400" />{" "}
          </div>{" "}
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Create Account
          </h2>{" "}
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {" "}
            Join ShopVibe and enjoy premium shopping{" "}
          </p>{" "}
        </div>{" "}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {" "}
          <div>
            {" "}
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Full Name
            </label>{" "}
            <div className="relative">
              {" "}
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {" "}
                <UserIcon className="h-5 w-5 text-gray-400" />{" "}
              </div>{" "}
              <input
                type="text"
                required
                className="input-field pl-10 bg-white dark:bg-gray-800 backdrop-blur-sm focus:bg-white dark:focus:bg-gray-800 transition-colors"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
              />{" "}
            </div>{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Email Address
            </label>{" "}
            <div className="relative">
              {" "}
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {" "}
                <Mail className="h-5 w-5 text-gray-400" />{" "}
              </div>{" "}
              <input
                type="email"
                required
                className="input-field pl-10 bg-white dark:bg-gray-800 backdrop-blur-sm focus:bg-white dark:focus:bg-gray-800 transition-colors"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />{" "}
            </div>{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>{" "}
            <div className="relative">
              {" "}
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {" "}
                <Lock className="h-5 w-5 text-gray-400" />{" "}
              </div>{" "}
              <input
                type={showPassword ? "text" : "password"}
                required
                className="input-field pl-10 pr-10 bg-white dark:bg-gray-800 backdrop-blur-sm focus:bg-white dark:focus:bg-gray-800 transition-colors"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />{" "}
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                {" "}
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Confirm Password
            </label>{" "}
            <div className="relative">
              {" "}
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {" "}
                <Lock className="h-5 w-5 text-gray-400" />{" "}
              </div>{" "}
              <input
                type={showConfirmPassword ? "text" : "password"}
                required
                className="input-field pl-10 pr-10 bg-white dark:bg-gray-800 backdrop-blur-sm focus:bg-white dark:focus:bg-gray-800 transition-colors"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
              />{" "}
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 focus:outline-none"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {" "}
                {showConfirmPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary py-3.5 mt-2 flex justify-center items-center rounded-xl shadow-lg shadow-blue-500/30 group disabled: disabled:cursor-not-allowed"
          >
            {" "}
            {isSubmitting ? (
              "Creating Account..."
            ) : (
              <>
                Register{" "}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}{" "}
          </button>{" "}
        </form>{" "}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700/50 text-center">
          {" "}
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {" "}
            Already have an account?{" "}
            <Link
              to={redirect ? `/login?redirect=${redirect}` : "/login"}
              className="font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors"
            >
              {" "}
              Sign in instead{" "}
            </Link>{" "}
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default Register;
