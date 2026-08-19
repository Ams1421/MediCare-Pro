import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi";
import useAuth from "../../hooks/useAuth";
import bgImage from "../../assets/images/image.png";
import logo from "../../assets/logo/logo.png";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await authApi.login({
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe,
      });

      const result = response.data;

      if (!result?.succeeded || !result?.data) {
        setError(
          result?.message || "Unable to login. Please check your credentials."
        );
        return;
      }

      login(result.data);
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Login failed:", err);
      const message =
        err.response?.data?.message ||
        "Unable to login. Please check your credentials.";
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
      
      {/* Deep blue overlay tint to ensure crisp text contrast and matching medical look */}
      <div className="absolute inset-0 bg-blue-950/50 backdrop-blur-[1px] pointer-events-none" />

      <div className="relative flex w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        
        {/* Left Hero Column */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-900 p-10 text-white relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)] pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 shadow-lg overflow-hidden">
  <img
    src={logo}
    alt="MediCare Pro Logo"
    className="h-10 w-10 object-contain"
  />
</div>
              <div>
                <h2 className="text-xl font-bold tracking-wide">MediCare Pro</h2>
                <p className="text-xs text-blue-200">Hospital Management System</p>
              </div>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight mb-4">
              Smart Healthcare Starts Here.
            </h1>
            <p className="text-sm text-blue-100 mb-8 leading-relaxed">
              Manage doctors, patients, appointments, billing and hospital operations from one secure platform designed for modern healthcare.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] cursor-pointer shadow-sm">
                <div className="rounded-xl bg-white/15 p-2">👨‍⚕️</div>
                <div>
                  <h4 className="text-sm font-semibold">Doctor Management</h4>
                  <p className="text-xs text-blue-200">Manage doctors and departments.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] cursor-pointer shadow-sm">
                <div className="rounded-xl bg-white/15 p-2">❤️</div>
                <div>
                  <h4 className="text-sm font-semibold">Patient Care</h4>
                  <p className="text-xs text-blue-200">Digital patient records and appointments.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] cursor-pointer shadow-sm">
                <div className="rounded-xl bg-white/15 p-2">🛡️</div>
                <div>
                  <h4 className="text-sm font-semibold">Secure Access</h4>
                  <p className="text-xs text-blue-200">JWT secured authentication system.</p>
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
            <div className="mb-8">
              <span className="text-xs font-semibold text-blue-600 tracking-wider uppercase">Welcome Back</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">Sign in to your account</h2>
              <p className="text-sm text-slate-500 mt-1">Access your MediCare Pro dashboard securely.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">✉️</span>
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

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">🔒</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-11 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600 text-xs font-semibold"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm py-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-slate-600 select-none">Remember me</span>
                </label>
                <a href="/forgot-password" onClick={(e) => { e.preventDefault(); navigate("/forgot-password"); }} className="font-semibold text-blue-600 hover:text-blue-700">
                Forgot Password?
                </a>
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 p-3.5 text-xs font-medium text-red-600 border border-red-100">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60"
              >
                {loading ? "Signing In..." : "🔒 Sign In"}
              </button>
            </form>

            <div className="mt-5 text-center">
              <p className="text-xs text-slate-500">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Register here
                </button>
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-blue-50/60 p-4 border border-blue-100 flex items-start gap-3">
              <span className="text-blue-600 text-lg">🛡️</span>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Secure Authentication</h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                  Your credentials are securely protected using JWT authentication and encrypted communication.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs font-medium text-slate-600">MediCare Pro</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Hospital Management System</p>
            <p className="text-[10px] text-slate-400 mt-2">© 2026 MediCare Pro. All Rights Reserved.</p>
          </div>
        </div>

      </div>
    </div>
  );
}