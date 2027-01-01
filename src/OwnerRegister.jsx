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

  // Handle input changes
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

  // Validate form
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

  // Submit registration to Node.js API
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setApiError("");
    setSuccessMessage("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const {
        confirmPassword,
        ...registrationData
      } = formData;

      const payload = {
        ...registrationData,

        fullName: registrationData.fullName.trim(),
        mobile: registrationData.mobile.trim(),
        pgName: registrationData.pgName.trim(),
        city: registrationData.city.trim(),
        address: registrationData.address.trim(),

        numberOfProperties: Number(
          registrationData.numberOfProperties
        ),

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
          response.data?.message ||
            "Unable to create your account."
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

  // Neon Futuristic input styling
  const inputClass = (field) =>
    `neon-input w-full rounded-xl border px-4 py-3 outline-none transition-all duration-300 ${
      errors[field]
        ? "border-red-500/70 focus:ring-2 focus:ring-red-500/20"
        : "border-slate-700 bg-[#101a30] hover:border-cyan-500/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
    }`;

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-200";

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 text-xs text-red-400" role="alert">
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
    <div className="owner-page relative min-h-screen overflow-hidden bg-[#070b18] px-4 py-8 sm:px-6 sm:py-10">

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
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
            transform: scale(0.94);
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
            transform: translateY(-12px);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(25px, -30px);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.35;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.12);
          }
        }

        @keyframes borderGlow {
          0%, 100% {
            box-shadow:
              0 0 10px rgba(34, 211, 238, 0.08),
              0 0 25px rgba(59, 130, 246, 0.04);
          }
          50% {
            box-shadow:
              0 0 20px rgba(34, 211, 238, 0.16),
              0 0 45px rgba(59, 130, 246, 0.08);
          }
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.7s ease-out both;
        }

        .animate-fade-in {
          animation: fadeIn 0.35s ease-out both;
        }

        .animate-scale-in {
          animation: scaleIn 0.55s ease-out both;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: floatSlow 9s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulseGlow 6s ease-in-out infinite;
        }

        .animate-border-glow {
          animation: borderGlow 5s ease-in-out infinite;
        }

        .animate-modal {
          animation: modalIn 0.3s ease-out both;
        }

        .neon-input {
          background-color: #101a30 !important;
          color: #ffffff !important;
          color-scheme: dark;
          caret-color: #22d3ee;
          -webkit-text-fill-color: #ffffff !important;
        }

        .neon-input::placeholder {
          color: #64748b !important;
          -webkit-text-fill-color: #64748b !important;
        }

        .neon-input:focus {
          box-shadow:
            0 0 0 3px rgba(34, 211, 238, 0.12),
            0 0 18px rgba(34, 211, 238, 0.12);
        }

        .neon-input:-webkit-autofill,
        .neon-input:-webkit-autofill:hover,
        .neon-input:-webkit-autofill:focus {
          -webkit-text-fill-color: #ffffff !important;
          -webkit-box-shadow: 0 0 0 1000px #101a30 inset !important;
          transition: background-color 9999s ease-in-out 0s;
        }

        .neon-card {
          background: linear-gradient(
            145deg,
            rgba(17, 27, 49, 0.97),
            rgba(10, 17, 34, 0.98)
          );
          border: 1px solid rgba(56, 189, 248, 0.22);
          box-shadow:
            0 25px 80px rgba(0, 0, 0, 0.4),
            0 0 40px rgba(34, 211, 238, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }

        .neon-divider {
          border-color: rgba(148, 163, 184, 0.13);
        }

        .neon-glow {
          filter: blur(85px);
          pointer-events: none;
        }

        .neon-grid {
          background-image:
            linear-gradient(rgba(56, 189, 248, 0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56, 189, 248, 0.045) 1px, transparent 1px);
          background-size: 45px 45px;
        }

        .neon-select option {
          background-color: #101a30;
          color: #ffffff;
        }

        .neon-checkbox {
          accent-color: #06b6d4;
        }

        @media (prefers-reduced-motion: reduce) {
          .owner-page *,
          .owner-page *::before,
          .owner-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Futuristic Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="neon-glow animate-pulse-glow absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/25" />

        <div className="neon-glow animate-float-slow absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-cyan-500/20" />

        <div className="neon-glow animate-pulse-glow absolute -bottom-48 left-1/4 h-[500px] w-[500px] rounded-full bg-purple-600/20" />

        <div className="neon-grid absolute inset-0 opacity-70" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#070b18]/20 to-[#070b18]" />

        <div className="animate-float absolute left-[8%] top-[20%] h-3 w-3 rounded-full border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />

        <div className="animate-float-slow absolute right-[12%] top-[15%] h-5 w-5 rounded-full border border-purple-400/50 shadow-[0_0_15px_rgba(168,85,247,0.5)]" />

        <div className="animate-float absolute bottom-[18%] right-[8%] h-3 w-3 rounded-full bg-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.7)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">

        {/* Back Button */}
        <div className="mb-7 animate-fade-in">
          <Link
            to="/get-started"
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2.5 text-sm font-semibold text-slate-300 backdrop-blur-md transition duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300"
          >
            <span className="transition-transform group-hover:-translate-x-1">
              ←
            </span>
            Go back
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8 animate-fade-up text-center">

          <div className="animate-float relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-300/40 bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-purple-600/30 text-4xl shadow-[0_0_35px_rgba(34,211,238,0.2)] backdrop-blur-xl">
            🏢

            <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-[#070b18] bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
          </div>

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            PGManager Registration
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Create Owner Account
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            Register your PG or hostel and manage your properties
            from one powerful dashboard.
          </p>
        </div>

        {/* Form Card */}
        <div className="neon-card animate-scale-in animate-border-glow rounded-3xl p-5 sm:p-8 md:p-10">

          <form onSubmit={handleSubmit} noValidate>

            {/* Personal Information */}
            <div className="mb-8">

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl shadow-[0_0_15px_rgba(34,211,238,0.08)]">
                  👤
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white">
                    Personal Information
                  </h2>

                  <p className="text-xs text-slate-400">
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

                  <div className={`flex overflow-hidden rounded-xl border bg-[#101a30] transition-all focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/20 ${
                    errors.mobile
                      ? "border-red-500/70"
                      : "border-slate-700"
                  }`}>

                    <span className="flex items-center border-r border-slate-700 bg-slate-800/80 px-4 text-sm font-semibold text-cyan-300">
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
                      className="neon-input w-full px-4 py-3 outline-none"
                      aria-invalid={!!errors.mobile}
                    />

                    {mobileValid && (
                      <span className="flex items-center pr-4 text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]">
                        ✓
                      </span>
                    )}
                  </div>

                  <div className="mt-1 flex justify-between text-xs">
                    <span className={errors.mobile ? "text-red-400" : "text-slate-500"}>
                      {errors.mobile ||
                        "Enter a valid 10-digit Indian number"}
                    </span>

                    <span className="text-slate-500">
                      {formData.mobile.length}/10
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="my-8 border-t neon-divider" />

            {/* Property Information */}
            <div className="mb-8">

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-xl shadow-[0_0_15px_rgba(59,130,246,0.08)]">
                  🏢
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white">
                    Property Information
                  </h2>

                  <p className="text-xs text-slate-400">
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
                    className={`${inputClass("propertyType")} neon-select`}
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
                  <label className={labelClass} htmlFor="numberOfProperties">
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
                    className={inputClass("address")}
                  />

                  <ErrorText name="address" />
                </div>
              </div>
            </div>

            <div className="my-8 border-t neon-divider" />

            {/* Account Security */}
            <div className="mb-8">

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/10 text-xl shadow-[0_0_15px_rgba(168,85,247,0.08)]">
                  🔐
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white">
                    Account Security
                  </h2>

                  <p className="text-xs text-slate-400">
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

                  <div className="mt-3 space-y-1.5 text-xs">
                    {passwordRules.map((rule) => (
                      <p
                        key={rule.label}
                        className={
                          rule.valid
                            ? "text-cyan-400"
                            : "text-slate-500"
                        }
                      >
                        {rule.valid ? "✓" : "○"} {rule.label}
                      </p>
                    ))}
                  </div>

                  <ErrorText name="password" />
                </div>

                <div>
                  <label className={labelClass} htmlFor="confirmPassword">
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
                    <p className={`mt-2 text-xs ${
                      passwordsMatch
                        ? "text-cyan-400"
                        : "text-red-400"
                    }`}>
                      {passwordsMatch
                        ? "✓ Passwords match"
                        : "Passwords do not match"}
                    </p>
                  )}

                  <ErrorText name="confirmPassword" />
                </div>
              </div>
            </div>

            <div className="my-8 border-t neon-divider" />

            {/* Terms and Conditions */}
            <div className="mb-6">

              <div className="flex items-start gap-3">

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
                  className="neon-checkbox mt-1 h-4 w-4 cursor-pointer"
                />

                <label
                  htmlFor="agreeTerms"
                  className="text-sm leading-6 text-slate-400"
                >
                  I have read and agree to the{" "}

                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="font-semibold text-cyan-400 transition hover:text-purple-400 hover:underline"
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
                className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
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
                className="mb-5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-4 text-sm text-cyan-300"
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
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-6 py-4 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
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

            <p className="mt-5 text-center text-sm text-slate-400">
              Already have an account?{" "}

              <Link
                to="/login"
                className="font-semibold text-cyan-400 transition hover:text-purple-400 hover:underline"
              >
                Login
              </Link>
            </p>

          </form>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Your information is used to create and manage your owner account.
        </p>
      </div>

      {/* Terms and Conditions Modal */}
      {showTerms && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-fade-in"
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
            className="animate-modal flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#101a30] shadow-[0_0_50px_rgba(34,211,238,0.12)]"
          >

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-700 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 px-6 py-5">

              <div>
                <h2
                  id="terms-title"
                  className="text-xl font-bold text-white"
                >
                  Terms & Conditions
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Please read these terms before registering.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowTerms(false)}
                aria-label="Close terms and conditions"
                className="rounded-lg px-3 py-2 text-xl text-slate-400 transition hover:bg-slate-700 hover:text-cyan-300"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto px-6 py-5 text-sm leading-6 text-slate-300">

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

                  <h3 className="mb-1 font-bold text-cyan-300">
                    {heading}
                  </h3>

                  <p>{description}</p>

                </section>
              ))}

              <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4 text-xs leading-5 text-cyan-100">
                By accepting these terms, you confirm that the
                information you provide is accurate and that you
                agree to use the platform responsibly.
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-700 bg-[#0b1427] p-5 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => setShowTerms(false)}
                className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:bg-slate-800"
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
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-blue-500 hover:shadow-cyan-500/30"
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