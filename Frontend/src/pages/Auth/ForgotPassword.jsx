import { useState } from "react";
import { Link } from "react-router-dom";
import { authApi } from "../../api/authApi";
import logo from "../../assets/logo/logo.png";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await authApi.forgotPassword({
        email,
      });

      const result = response.data;

      if (!result?.succeeded) {
        throw new Error(
          result?.message ||
            "Unable to send password reset email.",
        );
      }

      setMessage(
        result.message ||
          "Password reset email sent successfully.",
      );
    } catch (err) {
      console.error("Forgot password error:", err);

      const backendMessage =
        err.response?.data?.message ||
        err.response?.data?.errors ||
        err.message;

      setError(
        backendMessage ||
          "Unable to process your request. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        {/* Logo + Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <img
              src={logo}
              alt="MediCare Pro Logo"
              className="h-full w-full object-contain"
            />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Forgot Password?
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Enter your email address and we'll send you a
            password reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              required
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-100 bg-red-50 p-3.5 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {message && (
            <div className="rounded-xl border border-green-100 bg-green-50 p-3.5 text-sm font-medium text-green-600">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60"
          >
            {loading
              ? "Sending..."
              : "Send Reset Link"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            ← Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}