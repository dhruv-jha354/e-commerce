import { useState, useContext, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { Mail, Lock, LogIn } from "lucide-react";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const redirect =
    location.state?.from?.pathname || location.search.split("=")[1] || "/";
  useEffect(() => {
    if (user) {
      navigate(redirect);
    }
  }, [user, navigate, redirect]);
  const submitHandler = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await login(email, password);
      toast.success("Logged in successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid email or password");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      {" "}
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        {" "}
        <div>
          {" "}
          <h2 className="mt-2 text-center text-3xl font-extrabold text-gray-900">
            {" "}
            Welcome Back{" "}
          </h2>{" "}
          <p className="mt-2 text-center text-sm text-gray-600">
            {" "}
            Sign in to your account to continue{" "}
          </p>{" "}
        </div>{" "}
        <form className="mt-8 space-y-6" onSubmit={submitHandler}>
          {" "}
          <div className="space-y-4">
            {" "}
            <div>
              {" "}
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address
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
                  className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />{" "}
              </div>{" "}
            </div>{" "}
            <div>
              {" "}
              <div className="flex justify-between items-center mb-1">
                {" "}
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>{" "}
                <a
                  href="#"
                  className="text-xs font-medium text-blue-600 hover:text-blue-500"
                >
                  Forgot your password?
                </a>{" "}
              </div>{" "}
              <div className="relative">
                {" "}
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  {" "}
                  <Lock className="h-5 w-5 text-gray-400" />{" "}
                </div>{" "}
                <input
                  type="password"
                  required
                  className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div>
            {" "}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${isSubmitting ? " cursor-not-allowed" : ""}`}
            >
              {" "}
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  {" "}
                  <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                    {" "}
                    <LogIn className="h-5 w-5 text-blue-500 group-hover:text-blue-400 transition-colors" />{" "}
                  </span>{" "}
                  Sign in{" "}
                </>
              )}{" "}
            </button>{" "}
          </div>{" "}
        </form>{" "}
        <div className="text-center mt-6">
          {" "}
          <p className="text-sm text-gray-600">
            {" "}
            Don't have an account?{" "}
            <Link
              to={redirect ? `/register?redirect=${redirect}` : "/register"}
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              {" "}
              Sign up now{" "}
            </Link>{" "}
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default Login;
