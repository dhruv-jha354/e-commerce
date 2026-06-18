import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";
import { KeyRound, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await api.post("/forgot-password", { email });
      if (response.data.success) {
        toast.success(response.data.message);
        setIsSent(true);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send reset link");
    }
    setIsSubmitting(false);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      {" "}
      {/* Decorative Background Elements */}{" "}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-amber-500/20 dark:bg-amber-600/20 rounded-full blur-3xl"></div>{" "}
      <div className="absolute bottom-[20%] right-[10%] w-72 h-72 bg-rose-500/20 dark:bg-rose-600/20 rounded-full blur-3xl"></div>{" "}
      <div className="max-w-md w-full glass-card p-10 z-10 animate-slide-up">
        {" "}
        <div className="text-center mb-8">
          {" "}
          <div className="bg-blue-100 dark:bg-blue-900/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner transform rotate-12 hover:rotate-0 transition-transform duration-300">
            {" "}
            <KeyRound className="h-8 w-8 text-blue-600 dark:text-blue-400" />{" "}
          </div>{" "}
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Reset Password
          </h2>{" "}
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {" "}
            Enter your email to receive a secure reset link{" "}
          </p>{" "}
        </div>{" "}
        {!isSent ? (
          <form className="space-y-6" onSubmit={handleSubmit}>
            {" "}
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
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary py-3.5 flex justify-center items-center rounded-xl shadow-lg shadow-blue-500/30 group disabled: disabled:cursor-not-allowed"
            >
              {" "}
              {isSubmitting ? (
                "Sending Link..."
              ) : (
                <>
                  Send Reset Link{" "}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}{" "}
            </button>{" "}
          </form>
        ) : (
          <div className="text-center animate-fade-in">
            {" "}
            <div className="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-800 shadow-sm flex flex-col items-center">
              {" "}
              <CheckCircle2 className="h-10 w-10 text-emerald-500 dark:text-emerald-400 mb-3" />{" "}
              <p className="font-medium">
                {" "}
                A password reset link has been successfully sent to <br />
                <strong className="text-emerald-900 dark:text-emerald-300 mt-2 block">
                  {email}
                </strong>{" "}
              </p>{" "}
            </div>{" "}
          </div>
        )}{" "}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700/50 text-center">
          {" "}
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {" "}
            Remember your password?{" "}
            <Link
              to="/login"
              className="font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors"
            >
              {" "}
              Sign in{" "}
            </Link>{" "}
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default ForgotPassword;
