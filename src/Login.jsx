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

    if (loading) return;

    setApiError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          mobile: formData.mobile,
          password: formData.password,
          role,
        },
        {
          timeout: 15000,
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const user = response.data?.user;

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
      if (error.response) {
        const status = error.response.status;

        if (status === 401) {
          setApiError("Invalid mobile number or password.");
        } else if (status === 403) {
          setApiError(
            error.response.data?.message ||
              "Your account is currently unavailable."
          );
        } else {
          setApiError(
            error.response.data?.message ||
              "Unable to login. Please try again."
          );
        }
      } else if (error.code === "ECONNABORTED") {
        setApiError("Request timed out. Please try again.");
      } else {
        setApiError("Unable to connect to the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const forgotPasswordRoute =
    role === "owner" ? "/owner/forgot-password" : "/tenant/forgot-password";

  const dashboardStats = [
    {
      title: "Total Tenants",
      value: "128",
      subtitle: "Property overview",
      icon: "users",
      color: "blue",
    },
    {
      title: "Occupancy",
      value: "86%",
      subtitle: "Occupancy overview",
      icon: "building",
      color: "cyan",
    },
    {
      title: "Rent Collected",
      value: "₹1.8L",
      subtitle: "Illustrative figure",
      icon: "wallet",
      color: "indigo",
    },
    {
      title: "Pending Rent",
      value: "₹24K",
      subtitle: "Illustrative figure",
      icon: "clock",
      color: "orange",
    },
  ];

  const statColors = {
    blue: "bg-blue-50 border-blue-100 text-blue-600",
    cyan: "bg-cyan-50 border-cyan-100 text-cyan-600",
    indigo: "bg-indigo-50 border-indigo-100 text-indigo-600",
    orange: "bg-orange-50 border-orange-100 text-orange-600",
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-4 text-sm text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
        : "border-slate-200 hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
    }`;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F3F9FF] px-4 py-8 sm:px-6">
      <style>
        {`
          @keyframes loginFloat {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-14px);
            }
          }

          @keyframes loginFade {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes loginRotate {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes loginShimmer {
            from {
              background-position: 0% 50%;
            }
            to {
              background-position: 200% 50%;
            }
          }

          .login-float {
            animation: loginFloat 7s ease-in-out infinite;
          }

          .login-fade {
            animation: loginFade 0.7s ease-out both;
          }

          .login-rotate {
            animation: loginRotate 35s linear infinite;
          }

          .login-gradient-text {
            background: linear-gradient(
              100deg,
              #2563eb,
              #0ea5e9,
              #06b6d4
            );
            background-size: 200% auto;
            background-clip: text;
            -webkit-background-clip: text;
            color: transparent;
            animation: loginShimmer 7s linear infinite;
          }

          .login-main-card {
            background: rgba(255, 255, 255, 0.92);
            border: 1px solid rgba(191, 219, 254, 0.7);
            box-shadow: 0 25px 80px rgba(30, 64, 175, 0.09);
          }

          .login-submit {
            background: linear-gradient(
              105deg,
              #2563eb,
              #0ea5e9 55%,
              #06b6d4
            );
            box-shadow: 0 10px 25px rgba(37, 99, 235, 0.2);
          }

          .login-submit:hover:not(:disabled) {
            box-shadow: 0 14px 32px rgba(37, 99, 235, 0.3);
            transform: translateY(-2px);
          }

          .login-stat-card {
            transition: all 0.3s ease;
          }

          .login-stat-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 25px rgba(37, 99, 235, 0.08);
          }

          @media (prefers-reduced-motion: reduce) {
            .login-float,
            .login-fade,
            .login-rotate,
            .login-gradient-text {
              animation: none !important;
            }

            *,
            *::before,
            *::after {
              scroll-behavior: auto !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}
      </style>

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.07) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="login-float absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-sky-300/25 blur-[130px]" />

        <div className="login-float absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-300/25 blur-[130px]" />

        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-200/20 blur-[120px]" />

        <div className="absolute right-16 top-20 h-3 w-3 rounded-full bg-sky-400/60 blur-[1px]" />

        <div className="absolute bottom-24 left-20 h-2 w-2 rounded-full bg-blue-400/60 blur-[1px]" />
      </div>

      {/* Main Container */}
      <div className="login-main-card login-fade relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[28px] lg:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EAF5FF] via-[#E5F3FF] to-[#E0F7FF] p-10 text-slate-800 lg:flex xl:p-12">

          {/* Decorative Elements */}
          <div className="login-rotate absolute -right-32 -top-32 h-96 w-96 rounded-full border border-blue-300/30" />

          <div className="login-rotate absolute -right-16 -top-16 h-72 w-72 rounded-full border border-cyan-300/30" />

          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="absolute right-24 top-32 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.7)]" />

          <div className="absolute bottom-40 right-20 h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />

          {/* Logo */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/20">
                <span className="text-3xl font-black text-white">P</span>
                <div className="absolute inset-0 rounded-xl border border-white/40" />
              </div>

              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  PG<span className="text-blue-600">Manager</span>
                </h1>

                <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-500">
                  Smart Management System
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-12">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Intelligent PG Management Platform
            </div>

            <h2 className="mb-6 text-5xl font-black leading-tight tracking-tight text-slate-900">
              Manage your
              <span className="login-gradient-text block">
                PG business
              </span>
              smarter.
            </h2>

            <p className="max-w-md text-lg leading-relaxed text-slate-600">
              Manage properties, tenants, rent payments and daily operations
              from one powerful dashboard.
            </p>

            {/* Dashboard Preview */}
            <div className="login-float relative mt-10 rounded-2xl border border-blue-100 bg-white/85 p-5 shadow-xl shadow-blue-900/5 backdrop-blur-xl">

              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent" />

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-blue-600">
                    Dashboard Overview
                  </p>

                  <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                    Business Summary
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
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

              <div className="grid grid-cols-2 gap-3">
                {dashboardStats.map((item) => (
                  <div
                    key={item.title}
                    className="login-stat-card rounded-xl border border-blue-100/80 bg-[#F8FBFF] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-500">
                        {item.title}
                      </p>

                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          statColors[item.color]
                        }`}
                      >
                        {item.icon === "users" && (
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m12-13a4 4 0 110 8m4 5v-2a4 4 0 00-3-3.87M10 11a4 4 0 100-8 4 4 0 000 8z"
                            />
                          </svg>
                        )}

                        {item.icon === "building" && (
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9h.01M9 12h.01M9 15h.01"
                            />
                          </svg>
                        )}

                        {item.icon === "wallet" && (
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm0 3h18m-5 5h2"
                            />
                          </svg>
                        )}

                        {item.icon === "clock" && (
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
                            <path
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              d="M12 7v5l3 2"
                            />
                          </svg>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-3 text-2xl font-black text-slate-900">
                      {item.value}
                    </h3>

                    <p className="mt-1 text-[11px] font-medium text-emerald-600">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-500">
                  System status
                </span>

                <span className="flex items-center gap-2 text-xs font-semibold text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  All systems operational
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">
            <span>© {new Date().getFullYear()} PGManager</span>

            <span className="font-semibold uppercase tracking-widest">
              Built for smarter living
            </span>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="relative flex items-center justify-center bg-white/75 p-6 sm:p-10 lg:p-14">

          <div className="absolute right-10 top-0 h-40 w-40 rounded-full bg-blue-100/60 blur-3xl" />

          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-cyan-100/50 blur-3xl" />

          <div className="login-fade relative z-10 w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/20">
                <span className="text-3xl font-black text-white">P</span>
              </div>

              <h1 className="text-2xl font-extrabold text-slate-900">
                PG<span className="text-blue-600">Manager</span>
              </h1>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-blue-600">
                Welcome Back
              </p>

              <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Sign in to your account
              </h2>

              <p className="mt-3 leading-relaxed text-slate-500">
                Enter your credentials to access your dashboard.
              </p>
            </div>

            {/* Role Selector */}
            <div className="mb-7">
              <label className="mb-3 block text-sm font-bold text-slate-700">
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
                  aria-pressed={role === "owner"}
                  className={`group flex items-center gap-3 rounded-xl border p-4 transition-all duration-300 ${
                    role === "owner"
                      ? "border-blue-400 bg-blue-50 shadow-md shadow-blue-500/10"
                      : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/50"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg transition-all ${
                      role === "owner"
                        ? "bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20"
                        : "bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600"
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
                    <p className="font-bold text-slate-800">Owner</p>
                    <p className="text-xs text-slate-500">Manage PG</p>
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
                  aria-pressed={role === "tenant"}
                  className={`group flex items-center gap-3 rounded-xl border p-4 transition-all duration-300 ${
                    role === "tenant"
                      ? "border-blue-400 bg-blue-50 shadow-md shadow-blue-500/10"
                      : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/50"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg transition-all ${
                      role === "tenant"
                        ? "bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20"
                        : "bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600"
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
                    <p className="font-bold text-slate-800">Tenant</p>
                    <p className="text-xs text-slate-500">Access account</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>

              {/* Mobile Number */}
              <div>
                <label
                  htmlFor="mobile"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Mobile Number
                </label>

                <div
                  className={`flex items-center rounded-xl border bg-white transition-all duration-300 focus-within:ring-4 ${
                    errors.mobile
                      ? "border-red-400 focus-within:ring-red-100"
                      : "border-slate-200 focus-within:border-blue-500 focus-within:ring-blue-100"
                  }`}
                >
                  <span className="border-r border-slate-100 px-4 py-4 font-semibold text-slate-500">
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
                    inputMode="numeric"
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={
                      errors.mobile ? "mobile-error" : undefined
                    }
                    className="w-full bg-transparent px-4 py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>

                {errors.mobile && (
                  <p
                    id="mobile-error"
                    className="mt-2 text-sm font-medium text-red-500"
                  >
                    {errors.mobile}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-bold text-slate-700"
                  >
                    Password
                  </label>

                  <Link
                    to={forgotPasswordRoute}
                    className="text-sm font-bold text-blue-600 transition-colors hover:text-cyan-600"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div
                  className={`flex items-center rounded-xl border bg-white transition-all duration-300 focus-within:ring-4 ${
                    errors.password
                      ? "border-red-400 focus-within:ring-red-100"
                      : "border-slate-200 focus-within:border-blue-500 focus-within:ring-blue-100"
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
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? "password-error" : undefined
                    }
                    className="w-full bg-transparent px-4 py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="px-4 text-slate-400 transition-colors hover:text-blue-600"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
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
                        <circle cx="12" cy="12" r="3" strokeWidth="1.8" />
                      </svg>
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p
                    id="password-error"
                    className="mt-2 text-sm font-medium text-red-500"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {/* API Error */}
              {apiError && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
                >
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-500"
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

                  <p className="text-sm font-medium text-red-600">
                    {apiError}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="login-submit group relative w-full overflow-hidden rounded-xl py-4 font-bold text-white transition-all duration-300 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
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
              <p className="text-sm text-slate-500">
                Don't have an account?

                <Link
                  to="/get-started"
                  className="ml-1 font-bold text-blue-600 transition-colors hover:text-cyan-600"
                >
                  Create Account
                </Link>
              </p>
            </div>

            {/* Security Note */}
            <div className="mt-8 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
              <svg
                className="h-4 w-4 text-emerald-500"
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
    </div>
  );
}

export default Login;