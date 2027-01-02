import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function OwnerRegister() {
  const [showTerms, setShowTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    pgName: "",
    propertyType: "",
    numberOfProperties: "1",
    city: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const mobileValid = /^[6-9]\d{9}$/.test(formData.mobile);

  const passwordValid =
    formData.password.length >= 8 &&
    /[A-Z]/.test(formData.password) &&
    /[a-z]/.test(formData.password) &&
    /\d/.test(formData.password) &&
    /[^A-Za-z0-9]/.test(formData.password);

  const passwordsMatch =
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;

  const propertyCount = Number(formData.numberOfProperties);

  const propertyCountValid =
    Number.isInteger(propertyCount) &&
    propertyCount >= 1 &&
    propertyCount <= 1000;

  const handleChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    if (name === "mobile") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    if (name === "numberOfProperties") {
      updatedValue = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      ...(name === "password" || name === "confirmPassword"
        ? { password: "", confirmPassword: "" }
        : {}),
    }));

    setApiError("");
    setSuccessMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    const fullName = formData.fullName.trim();
    const pgName = formData.pgName.trim();
    const city = formData.city.trim();
    const address = formData.address.trim();

    if (!fullName) {
      newErrors.fullName = "Please enter your full name.";
    } else if (fullName.length < 2 || fullName.length > 80) {
      newErrors.fullName = "Name must be between 2 and 80 characters.";
    }

    if (!mobileValid) {
      newErrors.mobile = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!pgName) {
      newErrors.pgName = "Please enter your PG or hostel name.";
    } else if (pgName.length < 2 || pgName.length > 100) {
      newErrors.pgName = "PG name must be between 2 and 100 characters.";
    }

    const allowedPropertyTypes = [
      "Boys PG",
      "Girls PG",
      "Co-living",
      "Hostel",
    ];

    if (!allowedPropertyTypes.includes(formData.propertyType)) {
      newErrors.propertyType = "Please select a valid property type.";
    }

    if (!propertyCountValid) {
      newErrors.numberOfProperties =
        "Enter a whole number between 1 and 1,000.";
    }

    if (!city) {
      newErrors.city = "Please enter your city.";
    } else if (city.length < 2 || city.length > 60) {
      newErrors.city = "City must be between 2 and 60 characters.";
    }

    if (!address) {
      newErrors.address = "Please enter your property address.";
    } else if (address.length < 5 || address.length > 300) {
      newErrors.address = "Address must be between 5 and 300 characters.";
    }

    if (!passwordValid) {
      newErrors.password =
        "Use at least 8 characters with uppercase, lowercase, number and special character.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (!passwordsMatch) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!agreeTerms) {
      newErrors.terms = "You must accept the Terms & Conditions.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setApiError("");
    setSuccessMessage("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const { confirmPassword, ...registrationData } = formData;

      const payload = {
        ...registrationData,

        fullName: registrationData.fullName.trim(),
        mobile: registrationData.mobile.trim(),
        pgName: registrationData.pgName.trim(),
        city: registrationData.city.trim(),
        address: registrationData.address.trim(),

        numberOfProperties: Number(registrationData.numberOfProperties),

        acceptedTerms: true,
        termsVersion: "1.0",
      };

      const response = await axios.post(
        "http://localhost:3000/api/auth/owner/register",
        payload,
        {
          timeout: 15000,
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data?.success) {
        setSuccessMessage(
          response.data.message ||
            "Your owner account has been created successfully."
        );
      } else {
        setApiError(
          response.data?.message || "Unable to create your account."
        );
      }
    } catch (error) {
      if (error.response) {
        setApiError(
          error.response.data?.message ||
            "Registration failed. Please try again."
        );
      } else if (error.request) {
        setApiError(
          "Unable to connect to the server. Please check your connection and try again."
        );
      } else {
        setApiError(error.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Arctic Sky input styling
  const inputClass = (field) =>
    `arctic-input w-full rounded-xl border px-4 py-3.5 text-sm outline-none transition-all duration-300 ${
      errors[field]
        ? "border-red-300 bg-red-50/50 focus:border-red-400 focus:ring-4 focus:ring-red-100"
        : "border-slate-200 bg-white hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
    }`;

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 text-xs font-medium text-red-500" role="alert">
        {errors[name]}
      </p>
    ) : null;

  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: formData.password.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(formData.password),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(formData.password),
    },
    {
      label: "One number",
      valid: /\d/.test(formData.password),
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(formData.password),
    },
  ];

  return (
    <div className="owner-page relative min-h-screen overflow-hidden bg-[#F4FAFF] px-4 py-8 sm:px-6 sm:py-10">
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.97);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(18px, -20px);
          }
        }

        @keyframes cloudDrift {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(22px);
          }
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.65s ease-out both;
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out both;
        }

        .animate-scale-in {
          animation: scaleIn 0.5s ease-out both;
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: floatSlow 10s ease-in-out infinite;
        }

        .animate-cloud {
          animation: cloudDrift 12s ease-in-out infinite;
        }

        .animate-modal {
          animation: modalIn 0.3s ease-out both;
        }

        .arctic-input {
          color: #1e293b !important;
          caret-color: #2563EB;
          color-scheme: light;
          -webkit-text-fill-color: #1e293b !important;
        }

        .arctic-input::placeholder {
          color: #94a3b8 !important;
          -webkit-text-fill-color: #94a3b8 !important;
        }

        .arctic-input:focus {
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.09);
        }

        .arctic-input:-webkit-autofill,
        .arctic-input:-webkit-autofill:hover,
        .arctic-input:-webkit-autofill:focus {
          -webkit-text-fill-color: #1e293b !important;
          -webkit-box-shadow: 0 0 0 1000px #ffffff inset !important;
          transition: background-color 9999s ease-in-out 0s;
        }

        .arctic-card {
          background: #ffffff;
          border: 1px solid #e2efff;
          box-shadow:
            0 20px 60px rgba(37, 99, 235, 0.055),
            0 4px 16px rgba(56, 189, 248, 0.045);
        }

        .arctic-grid {
          background-image:
            linear-gradient(rgba(96, 165, 250, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(96, 165, 250, 0.07) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .arctic-glow {
          filter: blur(85px);
          pointer-events: none;
        }

        .arctic-select option {
          background: #ffffff;
          color: #1e293b;
        }

        .arctic-checkbox {
          accent-color: #2563EB;
        }

        .arctic-divider {
          border-color: #e8f1fc;
        }

        @media (prefers-reduced-motion: reduce) {
          .owner-page *,
          .owner-page *::before,
          .owner-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* Arctic Sky Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="arctic-glow animate-float-slow absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-300/30" />

        <div className="arctic-glow animate-cloud absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-sky-300/30" />

        <div className="arctic-glow animate-float-slow absolute -bottom-48 left-1/4 h-[500px] w-[500px] rounded-full bg-indigo-200/30" />

        <div className="arctic-grid absolute inset-0 opacity-70" />

        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#F4FAFF]/80" />

        {/* Soft sky decorations */}
        <div className="animate-float absolute left-[8%] top-[18%] h-3 w-3 rounded-full border border-blue-300/70 bg-white/70 shadow-[0_0_18px_rgba(96,165,250,0.35)]" />

        <div className="animate-float-slow absolute right-[12%] top-[15%] h-5 w-5 rounded-full border border-sky-300/70 bg-white/60" />

        <div className="animate-float absolute bottom-[18%] right-[8%] h-3 w-3 rounded-full bg-sky-300/70 shadow-[0_0_20px_rgba(56,189,248,0.4)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Back Button */}
        <div className="mb-7 animate-fade-in">
          <Link
            to="/get-started"
            className="group inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
          >
            <span className="transition-transform group-hover:-translate-x-1">
              ←
            </span>
            Go back
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8 animate-fade-up text-center">
          <div className="animate-float relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 text-4xl shadow-[0_12px_35px_rgba(37,99,235,0.12)]">
            🏢
            <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.5)]" />
          </div>

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            PGManager Registration
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Create Owner Account
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Register your PG or hostel and manage your properties from one
            powerful dashboard.
          </p>
        </div>

        {/* Form Card */}
        <div className="arctic-card animate-scale-in rounded-3xl p-5 sm:p-8 md:p-10">
          <form onSubmit={handleSubmit} noValidate>
            {/* Personal Information */}
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-xl text-blue-600">
                  👤
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Personal Information
                  </h2>

                  <p className="text-xs text-slate-500">
                    Your basic contact details
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="fullName">
                    Full Name *
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    maxLength={80}
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClass("fullName")}
                    aria-invalid={!!errors.fullName}
                  />

                  <ErrorText name="fullName" />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="mobile">
                    Mobile Number *
                  </label>

                  <div
                    className={`flex overflow-hidden rounded-xl border bg-white transition-all focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 ${
                      errors.mobile
                        ? "border-red-300"
                        : "border-slate-200"
                    }`}
                  >
                    <span className="flex items-center border-r border-blue-100 bg-blue-50/80 px-4 text-sm font-semibold text-blue-600">
                      +91
                    </span>

                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      value={formData.mobile}
                      onChange={handleChange}
                      className="arctic-input w-full px-4 py-3.5 outline-none"
                      aria-invalid={!!errors.mobile}
                    />

                    {mobileValid && (
                      <span className="flex items-center pr-4 font-bold text-blue-500">
                        ✓
                      </span>
                    )}
                  </div>

                  <div className="mt-1 flex justify-between text-xs">
                    <span
                      className={
                        errors.mobile
                          ? "text-red-500"
                          : "text-slate-400"
                      }
                    >
                      {errors.mobile ||
                        "Enter a valid 10-digit Indian number"}
                    </span>

                    <span className="text-slate-400">
                      {formData.mobile.length}/10
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="my-8 border-t arctic-divider" />

            {/* Property Information */}
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-xl text-sky-600">
                  🏢
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Property Information
                  </h2>

                  <p className="text-xs text-slate-500">
                    Tell us about your PG or hostel business
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="pgName">
                    PG / Hostel Name *
                  </label>

                  <input
                    id="pgName"
                    name="pgName"
                    type="text"
                    placeholder="e.g. Sunrise Boys PG"
                    maxLength={100}
                    value={formData.pgName}
                    onChange={handleChange}
                    className={inputClass("pgName")}
                  />

                  <ErrorText name="pgName" />
                </div>

                <div>
                  <label className={labelClass} htmlFor="propertyType">
                    Property Type *
                  </label>

                  <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className={`${inputClass("propertyType")} arctic-select`}
                  >
                    <option value="">Select property type</option>
                    <option value="Boys PG">Boys PG</option>
                    <option value="Girls PG">Girls PG</option>
                    <option value="Co-living">Co-living</option>
                    <option value="Hostel">Hostel</option>
                  </select>

                  <ErrorText name="propertyType" />
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor="numberOfProperties"
                  >
                    Number of Properties *
                  </label>

                  <input
                    id="numberOfProperties"
                    name="numberOfProperties"
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g. 1"
                    value={formData.numberOfProperties}
                    onChange={handleChange}
                    className={inputClass("numberOfProperties")}
                  />

                  <ErrorText name="numberOfProperties" />
                </div>

                <div>
                  <label className={labelClass} htmlFor="city">
                    City *
                  </label>

                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Enter your city"
                    maxLength={60}
                    value={formData.city}
                    onChange={handleChange}
                    className={inputClass("city")}
                  />

                  <ErrorText name="city" />
                </div>

                <div>
                  <label className={labelClass} htmlFor="address">
                    Full Address *
                  </label>

                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    autoComplete="street-address"
                    placeholder="Enter your property address"
                    maxLength={300}
                    value={formData.address}
                    onChange={handleChange}
                    className={`${inputClass("address")} resize-y`}
                  />

                  <ErrorText name="address" />
                </div>
              </div>
            </div>

            <div className="my-8 border-t arctic-divider" />

            {/* Account Security */}
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-xl text-indigo-600">
                  🔐
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Account Security
                  </h2>

                  <p className="text-xs text-slate-500">
                    Protect your account with a strong password
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="password">
                    Password *
                  </label>

                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    className={inputClass("password")}
                  />

                  <div className="mt-3 space-y-2 rounded-xl border border-blue-50 bg-[#F7FBFF] p-3 text-xs">
                    {passwordRules.map((rule) => (
                      <p
                        key={rule.label}
                        className={`flex items-center gap-2 ${
                          rule.valid
                            ? "font-medium text-blue-600"
                            : "text-slate-400"
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full ${
                            rule.valid
                              ? "bg-blue-100 text-blue-600"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          {rule.valid ? "✓" : "○"}
                        </span>

                        {rule.label}
                      </p>
                    ))}
                  </div>

                  <ErrorText name="password" />
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor="confirmPassword"
                  >
                    Confirm Password *
                  </label>

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={inputClass("confirmPassword")}
                  />

                  {formData.confirmPassword.length > 0 && (
                    <p
                      className={`mt-2 flex items-center gap-2 text-xs font-medium ${
                        passwordsMatch
                          ? "text-blue-600"
                          : "text-red-500"
                      }`}
                    >
                      {passwordsMatch ? "✓ Passwords match" : "✕ Passwords do not match"}
                    </p>
                  )}

                  <ErrorText name="confirmPassword" />
                </div>
              </div>
            </div>

            <div className="my-8 border-t arctic-divider" />

            {/* Terms and Conditions */}
            <div className="mb-6">
              <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-[#F7FBFF] p-4">
                <input
                  id="agreeTerms"
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => {
                    setAgreeTerms(e.target.checked);

                    setErrors((prev) => ({
                      ...prev,
                      terms: "",
                    }));
                  }}
                  className="arctic-checkbox mt-1 h-4 w-4 cursor-pointer"
                />

                <label
                  htmlFor="agreeTerms"
                  className="text-sm leading-6 text-slate-600"
                >
                  I have read and agree to the{" "}
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="font-semibold text-blue-600 transition hover:text-sky-500 hover:underline"
                  >
                    Terms & Conditions
                  </button>
                  .
                </label>
              </div>

              <ErrorText name="terms" />
            </div>

            {/* API Error */}
            {apiError && (
              <div
                className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                role="alert"
              >
                <div className="flex items-start gap-2">
                  <span>⚠</span>
                  <span>{apiError}</span>
                </div>
              </div>
            )}

            {/* API Success */}
            {successMessage && (
              <div
                className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
                role="status"
              >
                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <span>{successMessage}</span>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !!successMessage}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#38BDF8] px-6 py-4 font-semibold text-white shadow-[0_8px_22px_rgba(37,99,235,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(37,99,235,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[100%]" />

              <span className="relative flex items-center gap-2">
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Please wait...
                  </>
                ) : successMessage ? (
                  <>Account Created ✓</>
                ) : (
                  <>
                    Create Owner Account
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </>
                )}
              </span>
            </button>

            <p className="mt-5 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-blue-600 transition hover:text-sky-500 hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Your information is used to create and manage your owner account.
        </p>
      </div>

      {/* Terms and Conditions Modal */}
      {showTerms && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-sm animate-fade-in"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowTerms(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="terms-title"
            className="animate-modal flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_25px_80px_rgba(15,50,100,0.2)]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-blue-100 bg-gradient-to-r from-blue-50 via-white to-sky-50 px-6 py-5">
              <div>
                <h2
                  id="terms-title"
                  className="text-xl font-bold text-slate-800"
                >
                  Terms & Conditions
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Please read these terms before registering.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowTerms(false)}
                aria-label="Close terms and conditions"
                className="rounded-lg px-3 py-2 text-xl text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto px-6 py-5 text-sm leading-6 text-slate-600">
              {[
                [
                  "1. Account Registration",
                  "You must provide accurate, complete and up-to-date information while creating your owner account.",
                ],
                [
                  "2. Account Security",
                  "You are responsible for keeping your login credentials confidential and for activities carried out through your account.",
                ],
                [
                  "3. Property Information",
                  "You must provide correct information about your PG or hostel, including its name, address, type and number of properties.",
                ],
                [
                  "4. Acceptable Use",
                  "You agree not to misuse the platform, attempt unauthorized access, upload unlawful content or interfere with the service.",
                ],
                [
                  "5. Data and Privacy",
                  "Account and property information will be handled according to the platform's Privacy Policy.",
                ],
                [
                  "6. Service Availability",
                  "Maintenance, updates, technical problems or circumstances outside our control may temporarily affect access.",
                ],
                [
                  "7. Account Suspension and Termination",
                  "Accounts may be restricted or suspended where there is suspected misuse, a security risk or a violation of these terms, subject to applicable law.",
                ],
              ].map(([heading, description]) => (
                <section key={heading} className="mb-5">
                  <h3 className="mb-1 font-bold text-blue-700">
                    {heading}
                  </h3>

                  <p>{description}</p>
                </section>
              ))}

              <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs leading-5 text-blue-800">
                By accepting these terms, you confirm that the information you
                provide is accurate and that you agree to use the platform
                responsibly.
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-blue-100 bg-[#F8FBFF] p-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  setAgreeTerms(true);

                  setErrors((prev) => ({
                    ...prev,
                    terms: "",
                  }));

                  setShowTerms(false);
                }}
                className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200"
              >
                I Agree
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OwnerRegister;