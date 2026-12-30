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

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "mobile"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setApiError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setApiError("");

    try {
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

      if (response.data.success) {
        const loggedInRole = response.data.user?.role;

        if (loggedInRole !== role) {
          setApiError("Account role mismatch. Please try again.");
          return;
        }

        if (role === "owner") {
          navigate("/owner/dashboard");
        } else {
          navigate("/tenant/dashboard");
        }
      } else {
        setApiError(
          response.data.message || "Invalid mobile number or password"
        );
      }
    } catch (error) {
      if (error.response) {
        setApiError(
          error.response.data.message ||
            "Invalid mobile number or password"
        );
      } else if (error.request) {
        setApiError(
          "Server is not responding. Please try again."
        );
      } else {
        setApiError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-blue-200">
              P
            </div>

            <span className="text-2xl font-bold text-slate-900">
              PGManager
            </span>
          </Link>

          <p className="mt-3 text-sm text-slate-500">
            Manage your PG business smarter
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 p-6 sm:p-8">

          <div className="mb-7">
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome Back!
            </h1>

            <p className="text-sm text-slate-500 mt-2">
              Login to continue to your account.
            </p>
          </div>

          {/* Role Selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Login As
            </label>

            <div className="grid grid-cols-2 gap-3">

              {/* Owner */}
              <button
                type="button"
                onClick={() => {
                  setRole("owner");
                  setApiError("");
                }}
                className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                  role === "owner"
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4v18" />
                    <path d="M19 21V11l-6-4" />
                    <path d="M9 9v.01" />
                    <path d="M9 12v.01" />
                    <path d="M9 15v.01" />
                    <path d="M9 18v.01" />
                  </svg>

                  <span className="font-semibold text-sm">
                    PG Owner
                  </span>

                  <span className="text-xs">
                    Manage Property
                  </span>
                </div>
              </button>

              {/* Tenant */}
              <button
                type="button"
                onClick={() => {
                  setRole("tenant");
                  setApiError("");
                }}
                className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                  role === "tenant"
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                  </svg>

                  <span className="font-semibold text-sm">
                    Tenant
                  </span>

                  <span className="text-xs">
                    Manage Rent
                  </span>
                </div>
              </button>

            </div>
          </div>

          {/* API Error */}
          {apiError && (
            <div
              role="alert"
              className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm"
            >
              {apiError}
            </div>
          )}

          {/* Login Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >

            {/* Mobile */}
            <div>
              <label
                htmlFor="mobile"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Mobile Number
              </label>

              <div className="flex">
                <span className="flex items-center px-4 bg-slate-100 border border-r-0 border-slate-200 rounded-l-xl text-slate-600 font-medium">
                  +91
                </span>

                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  autoComplete="tel-national"
                  className={`w-full px-4 py-3 border rounded-r-xl outline-none transition-all ${
                    errors.mobile
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  }`}
                />
              </div>

              {errors.mobile && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.mobile}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <Link
                  to={
                    role === "owner"
                      ? "/owner/forgot-password"
                      : "/tenant/forgot-password"
                  }
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className={`w-full px-4 py-3 pr-16 border rounded-xl outline-none transition-all ${
                    errors.password
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  }`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500 hover:text-blue-600"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-200 hover:shadow-blue-300 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Logging in...
                </>
              ) : (
                `Login as ${role === "owner" ? "Owner" : "Tenant"}`
              )}
            </button>

          </form>

          {/* Registration Link */}
          <div className="mt-7 text-center text-sm text-slate-500">

            {role === "owner" ? (
              <>
                Don't have an owner account?{" "}
                <Link
                  to="/register/owner"
                  className="text-blue-600 font-semibold hover:text-blue-700"
                >
                  Register Now
                </Link>
              </>
            ) : (
              <>
                Are you a new tenant?{" "}
                <Link
                  to="/tenant/register"
                  className="text-blue-600 font-semibold hover:text-blue-700"
                >
                  Register Now
                </Link>
              </>
            )}

          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-6">
          © {new Date().getFullYear()} PGManager. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Login;
