import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("owner");
  const [formData, setFormData] = useState({
    mobile: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      const mobile = value.replace(/\D/g, "").slice(0, 10);

      setFormData((prev) => ({
        ...prev,
        mobile,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setApiError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setApiError("");

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          mobile: formData.mobile,
          password: formData.password,
          role: role,
        },
        {
          timeout: 15000,
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const user = response.data.user;

      if (!user) {
        setApiError("Invalid server response. Please try again.");
        return;
      }

      if (user.role !== role) {
        setApiError(`This account is not registered as a ${role}.`);
        return;
      }

      if (role === "owner") {
        navigate("/owner/dashboard");
      } else {
        navigate("/tenant/dashboard");
      }
    } catch (error) {
      console.error("Login Error:", error);

      if (error.response) {
        setApiError(
          error.response.data.message ||
            "Invalid mobile number or password."
        );
      } else if (error.code === "ECONNABORTED") {
        setApiError("Request timed out. Please try again.");
      } else {
        setApiError(
          "Unable to connect to the server. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const forgotPasswordRoute =
    role === "owner"
      ? "/owner/forgot-password"
      : "/tenant/forgot-password";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-4 py-8 sm:px-6 flex items-center justify-center">

      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.045)_1px,transparent_1px)] bg-[size:45px_45px]" />

      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[130px] animate-pulse" />

      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[130px] animate-pulse" />

      <div className="absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl overflow-hidden rounded-[28px] border border-cyan-400/20 bg-[#0b1224]/90 shadow-[0_0_80px_rgba(14,165,233,0.12)] backdrop-blur-2xl grid lg:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden border-r border-cyan-400/10 bg-gradient-to-br from-[#0c1d3b] via-[#101b3d] to-[#160e35] p-12 text-white">

          {/* Decorative Elements */}
          <div className="absolute -top-28 -right-28 h-96 w-96 rounded-full border border-cyan-400/10 animate-[spin_30s_linear_infinite]" />

          <div className="absolute -top-16 -right-16 h-72 w-72 rounded-full border border-blue-400/10 animate-[spin_22s_linear_infinite_reverse]" />

          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="absolute top-32 right-24 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_15px_5px_rgba(34,211,238,0.5)] animate-ping" />

          <div className="absolute bottom-40 right-20 h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_15px_5px_rgba(168,85,247,0.5)] animate-pulse" />

          {/* Logo */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">

              <div className="relative h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.35)]">

                <span className="text-3xl font-black text-white">
                  P
                </span>

                <div className="absolute inset-0 rounded-xl border border-white/30" />

              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  PG<span className="text-cyan-400">Manager</span>
                </h1>

                <p className="text-[10px] tracking-[3px] text-blue-300 uppercase">
                  Smart Management System
                </p>
              </div>

            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-16">

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 backdrop-blur-md mb-7">

              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)] animate-pulse" />

              Intelligent PG Management Platform

            </div>

            <h2 className="text-5xl font-bold leading-tight mb-6">
              Manage your

              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                PG business
              </span>

              smarter.
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed max-w-md">
              Manage properties, tenants, rent payments and
              daily operations from one powerful dashboard.
            </p>

            {/* Dashboard Preview */}
            <div className="relative mt-12 rounded-2xl border border-cyan-400/20 bg-[#111d38]/80 p-5 shadow-[0_0_40px_rgba(14,165,233,0.12)] backdrop-blur-xl animate-[float_5s_ease-in-out_infinite]">

              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

              <div className="flex items-center justify-between mb-6">

                <div>
                  <p className="text-sm text-cyan-300">
                    Dashboard Overview
                  </p>

                  <h3 className="text-xl font-bold mt-1 text-white">
                    Business Summary
                  </h3>
                </div>

                <div className="h-11 w-11 rounded-xl border border-cyan-400/20 bg-cyan-400/10 flex items-center justify-center text-cyan-300">

                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3v18h18M7 14l4-4 4 4 6-7"
                    />
                  </svg>

                </div>

              </div>

              <div className="grid grid-cols-2 gap-4">

                <div className="rounded-xl border border-cyan-400/10 bg-cyan-400/[0.06] p-4 hover:border-cyan-400/30 transition-all">

                  <p className="text-xs text-slate-400">
                    Total Tenants
                  </p>

                  <h3 className="text-2xl font-bold mt-2 text-white">
                    128
                  </h3>

                  <p className="text-xs text-emerald-400 mt-1">
                    Property overview
                  </p>

                </div>

                <div className="rounded-xl border border-blue-400/10 bg-blue-400/[0.06] p-4 hover:border-blue-400/30 transition-all">

                  <p className="text-xs text-slate-400">
                    Occupancy
                  </p>

                  <h3 className="text-2xl font-bold mt-2 text-white">
                    86%
                  </h3>

                  <p className="text-xs text-emerald-400 mt-1">
                    Occupancy overview
                  </p>

                </div>

                <div className="rounded-xl border border-purple-400/10 bg-purple-400/[0.06] p-4 hover:border-purple-400/30 transition-all">

                  <p className="text-xs text-slate-400">
                    Rent Collected
                  </p>

                  <h3 className="text-2xl font-bold mt-2 text-white">
                    ₹1.8L
                  </h3>

                  <p className="text-xs text-cyan-300 mt-1">
                    Illustrative figure
                  </p>

                </div>

                <div className="rounded-xl border border-orange-400/10 bg-orange-400/[0.06] p-4 hover:border-orange-400/30 transition-all">

                  <p className="text-xs text-slate-400">
                    Pending Rent
                  </p>

                  <h3 className="text-2xl font-bold mt-2 text-white">
                    ₹24K
                  </h3>

                  <p className="text-xs text-orange-300 mt-1">
                    Illustrative figure
                  </p>

                </div>

              </div>

              {/* Dashboard Bottom Indicator */}
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">

                <span className="text-xs text-slate-400">
                  System status
                </span>

                <span className="flex items-center gap-2 text-xs text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                  All systems operational
                </span>

              </div>

            </div>

          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">

            <span>
              © {new Date().getFullYear()} PGManager
            </span>

            <span className="tracking-widest uppercase">
              Built for smarter living
            </span>

          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="relative flex items-center justify-center p-6 sm:p-10 lg:p-14">

          <div className="absolute top-0 right-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative z-10 w-full max-w-md animate-[fadeIn_0.7s_ease-out]">

            {/* Mobile Logo */}
            <div className="flex items-center justify-center gap-3 mb-10 lg:hidden">

              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.3)]">

                <span className="text-3xl font-black text-white">
                  P
                </span>

              </div>

              <h1 className="text-2xl font-bold text-white">
                PG<span className="text-cyan-400">Manager</span>
              </h1>

            </div>

            {/* Heading */}
            <div className="mb-8">

              <p className="text-sm font-bold text-cyan-400 uppercase tracking-[3px] mb-3">
                Welcome Back
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Sign in to your account
              </h2>

              <p className="text-slate-400 mt-3 leading-relaxed">
                Enter your credentials to access your dashboard.
              </p>

            </div>

            {/* Role Selector */}
            <div className="mb-7">

              <label className="block text-sm font-semibold text-slate-300 mb-3">
                Select account type
              </label>

              <div className="grid grid-cols-2 gap-3">

                {/* Owner */}
                <button
                  type="button"
                  onClick={() => {
                    setRole("owner");
                    setApiError("");
                    setErrors({});
                  }}
                  className={`group flex items-center gap-3 rounded-xl border p-4 transition-all duration-300 ${
                    role === "owner"
                      ? "border-cyan-400/70 bg-cyan-400/10 shadow-[0_0_22px_rgba(34,211,238,0.12)]"
                      : "border-white/10 bg-white/[0.03] hover:border-cyan-400/40"
                  }`}
                >

                  <div
                    className={`h-11 w-11 rounded-lg flex items-center justify-center transition-all ${
                      role === "owner"
                        ? "bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                        : "bg-white/5 text-slate-400 group-hover:text-cyan-300"
                    }`}
                  >

                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01M15 14v.01M15 17v.01"
                      />
                    </svg>

                  </div>

                  <div className="text-left">
                    <p className="font-bold text-white">
                      Owner
                    </p>

                    <p className="text-xs text-slate-400">
                      Manage PG
                    </p>
                  </div>

                </button>

                {/* Tenant */}
                <button
                  type="button"
                  onClick={() => {
                    setRole("tenant");
                    setApiError("");
                    setErrors({});
                  }}
                  className={`group flex items-center gap-3 rounded-xl border p-4 transition-all duration-300 ${
                    role === "tenant"
                      ? "border-cyan-400/70 bg-cyan-400/10 shadow-[0_0_22px_rgba(34,211,238,0.12)]"
                      : "border-white/10 bg-white/[0.03] hover:border-cyan-400/40"
                  }`}
                >

                  <div
                    className={`h-11 w-11 rounded-lg flex items-center justify-center transition-all ${
                      role === "tenant"
                        ? "bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                        : "bg-white/5 text-slate-400 group-hover:text-cyan-300"
                    }`}
                  >

                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20 21a8 8 0 00-16 0M12 13a4 4 0 100-8 4 4 0 000 8z"
                      />
                    </svg>

                  </div>

                  <div className="text-left">
                    <p className="font-bold text-white">
                      Tenant
                    </p>

                    <p className="text-xs text-slate-400">
                      Access account
                    </p>
                  </div>

                </button>

              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Mobile Number */}
              <div>

                <label
                  htmlFor="mobile"
                  className="block text-sm font-semibold text-slate-300 mb-2"
                >
                  Mobile Number
                </label>

                <div
                  className={`flex items-center rounded-xl border bg-[#101a30]/80 transition-all duration-300 focus-within:ring-4 ${
                    errors.mobile
                      ? "border-red-400/70 focus-within:ring-red-500/10"
                      : "border-white/10 focus-within:border-cyan-400/70 focus-within:ring-cyan-400/10"
                  }`}
                >

                  <span className="pl-4 text-slate-400 font-medium">
                    +91
                  </span>

                  <input
                    id="mobile"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    maxLength={10}
                    autoComplete="tel-national"
                    className="w-full bg-transparent px-3 py-4 outline-none text-white placeholder:text-slate-500"
                  />

                </div>

                {errors.mobile && (
                  <p className="text-sm text-red-400 mt-2">
                    {errors.mobile}
                  </p>
                )}

              </div>

              {/* Password */}
              <div>

                <div className="flex items-center justify-between mb-2">

                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-300"
                  >
                    Password
                  </label>

                  <Link
                    to={forgotPasswordRoute}
                    className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    Forgot Password?
                  </Link>

                </div>

                <div
                  className={`relative flex items-center rounded-xl border bg-[#101a30]/80 transition-all duration-300 focus-within:ring-4 ${
                    errors.password
                      ? "border-red-400/70 focus-within:ring-red-500/10"
                      : "border-white/10 focus-within:border-cyan-400/70 focus-within:ring-cyan-400/10"
                  }`}
                >

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full bg-transparent px-4 py-4 outline-none text-white placeholder:text-slate-500"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="px-4 text-slate-400 hover:text-cyan-400 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >

                    {showPassword ? (
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.5 10.5 0 0112 5c5 0 8.5 4.5 9.5 7a11.8 11.8 0 01-3.1 4.3M6.2 6.2C3.9 7.7 2.7 10 2.5 12c.8 2.1 3.8 7 9.5 7 1 0 2-.2 2.9-.5"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
                        />

                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          strokeWidth="1.8"
                        />
                      </svg>
                    )}

                  </button>

                </div>

                {errors.password && (
                  <p className="text-sm text-red-400 mt-2">
                    {errors.password}
                  </p>
                )}

              </div>

              {/* API Error */}
              {apiError && (
                <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 animate-[fadeIn_0.3s_ease-out]">

                  <svg
                    className="h-5 w-5 text-red-400 shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v4m0 4h.01M10.3 3.8L1.9 18.3A2 2 0 003.6 21h16.8a2 2 0 001.7-2.7L13.7 3.8a2 2 0 00-3.4 0z"
                    />
                  </svg>

                  <p className="text-sm text-red-300">
                    {apiError}
                  </p>

                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 py-4 font-bold text-white shadow-[0_0_25px_rgba(14,165,233,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(14,165,233,0.4)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >

                <span className="relative z-10 flex items-center justify-center gap-3">

                  {loading ? (
                    <>
                      <svg
                        className="h-5 w-5 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          opacity="0.25"
                        />

                        <path
                          fill="currentColor"
                          opacity="0.75"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>

                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In

                      <svg
                        className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h14m-6-6l6 6-6 6"
                        />
                      </svg>
                    </>
                  )}

                </span>

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              </button>

            </form>

            {/* Registration Link */}
            <div className="mt-8 text-center">

              <p className="text-sm text-slate-400">
                Don't have an account?

                <Link
                  to="/get-started"
                  className="ml-1 font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Create Account
                </Link>
              </p>

            </div>

            {/* Security Note */}
            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">

              <svg
                className="h-4 w-4 text-cyan-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"
                />

                <path
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4"
                />
              </svg>

              Secure login powered by PGManager

            </div>

          </div>

        </div>

      </div>

      {/* Custom Animations */}
      <style>
        {`
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }

            50% {
              transform: translateY(-12px);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(15px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              scroll-behavior: auto !important;
            }
          }
        `}
      </style>

    </div>
  );
}

export default Login;