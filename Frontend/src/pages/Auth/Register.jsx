import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi";
import bgImage from "../../assets/images/image.png";
import logo from "../../assets/logo/logo.png";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Check password match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Basic password validation
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });

      const result = response.data;

      if (!result?.succeeded) {
        setError(
          result?.message ||
            "Unable to create account. Please check your details."
        );
        return;
      }

      setSuccess(
        result?.message ||
          "Registration successful. You can now sign in."
      );

      // Clear form after successful registration
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        password: "",
        confirmPassword: "",
      });

      // Redirect to login after short delay
      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1500);
    } catch (err) {
      console.error("Registration failed:", err);

      const message =
        err.response?.data?.message ||
        err.response?.data?.errors?.join?.(", ") ||
        "Unable to create account. Please try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Deep blue overlay tint */}
      <div className="absolute inset-0 bg-blue-950/50 backdrop-blur-[1px] pointer-events-none" />

      <div className="relative flex w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Left Hero Column */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-900 p-10 text-white relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)] pointer-events-none" />

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 shadow-lg">
  <img
    src={logo}
    alt="MediCare Pro Logo"
    className="h-10 w-10 object-contain"
  />
</div>

              <div>
                <h2 className="text-xl font-bold tracking-wide">
                  MediCare Pro
                </h2>
                <p className="text-xs text-blue-200">
                  Hospital Management System
                </p>
              </div>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight mb-4">
              Join MediCare Pro.
            </h1>

            <p className="text-sm text-blue-100 mb-8 leading-relaxed">
              Create your account and access a secure healthcare management
              platform designed for modern hospital operations.
            </p>

            <div className="space-y-3">

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] cursor-pointer shadow-sm">
                <div className="rounded-xl bg-white/15 p-2">
                  👨‍⚕️
                </div>

                <div>
                  <h4 className="text-sm font-semibold">
                    Doctor Management
                  </h4>

                  <p className="text-xs text-blue-200">
                    Manage doctors and departments.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] cursor-pointer shadow-sm">
                <div className="rounded-xl bg-white/15 p-2">
                  ❤️
                </div>

                <div>
                  <h4 className="text-sm font-semibold">
                    Patient Care
                  </h4>

                  <p className="text-xs text-blue-200">
                    Digital patient records and appointments.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] cursor-pointer shadow-sm">
                <div className="rounded-xl bg-white/15 p-2">
                  🛡️
                </div>

                <div>
                  <h4 className="text-sm font-semibold">
                    Secure Access
                  </h4>

                  <p className="text-xs text-blue-200">
                    JWT secured authentication system.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="text-xs text-blue-200 pt-6">
            © 2026 MediCare Pro • Secure • Reliable • Professional
          </div>
        </div>

        {/* Right Form Column */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-between bg-white">

          <div>

            <div className="mb-7">
              <span className="text-xs font-semibold text-blue-600 tracking-wider uppercase">
                Create Account
              </span>

              <h2 className="text-3xl font-bold text-slate-900 mt-1">
                Register your account
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Create your MediCare Pro account securely.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* First Name + Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    First Name
                  </label>

                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                      👤
                    </span>

                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Last Name
                  </label>

                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                      👤
                    </span>

                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none transition-all"
                      required
                    />
                  </div>
                </div>

              </div>

              {/* Email */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Email Address
                </label>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                    ✉️
                  </span>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Phone Number
                </label>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                    📱
                  </span>

                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Password
                </label>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                    🔒
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-11 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none transition-all"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600 text-xs font-semibold"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Confirm Password
                </label>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                    🔒
                  </span>

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-11 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none transition-all"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600 text-xs font-semibold"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl bg-red-50 p-3.5 text-xs font-medium text-red-600 border border-red-100">
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div className="rounded-xl bg-green-50 p-3.5 text-xs font-medium text-green-600 border border-green-100">
                  {success}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60"
              >
                {loading
                  ? "Creating Account..."
                  : "🔐 Create Account"}
              </button>

            </form>

            {/* Login link */}
            <div className="mt-5 text-center">
              <p className="text-xs text-slate-500">
                Already have an account?{" "}

                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Sign in here
                </button>
              </p>
            </div>

            {/* Security Information */}
            <div className="mt-6 rounded-2xl bg-blue-50/60 p-4 border border-blue-100 flex items-start gap-3">
              <span className="text-blue-600 text-lg">
                🛡️
              </span>

              <div>
                <h4 className="text-xs font-bold text-slate-800">
                  Secure Registration
                </h4>

                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                  Your account information is securely protected
                  using JWT authentication and encrypted communication.
                </p>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs font-medium text-slate-600">
              MediCare Pro
            </p>

            <p className="text-[11px] text-slate-400 mt-0.5">
              Hospital Management System
            </p>

            <p className="text-[10px] text-slate-400 mt-2">
              © 2026 MediCare Pro. All Rights Reserved.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}