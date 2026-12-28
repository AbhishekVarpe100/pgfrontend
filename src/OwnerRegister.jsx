
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function OwnerRegister() {
  const navigate = useNavigate();

  const [showTerms, setShowTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const termsModalRef = useRef(null);
  const termsCloseRef = useRef(null);
  const termsCheckboxRef = useRef(null);
  const redirectTimerRef = useRef(null);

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

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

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

  // Terms modal accessibility
  useEffect(() => {
    if (!showTerms) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    termsCloseRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowTerms(false);
      }

      if (e.key === "Tab" && termsModalRef.current) {
        const elements =
          termsModalRef.current.querySelectorAll(
            'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      termsCheckboxRef.current?.focus();
    };
  }, [showTerms]);

  const handleSubmit = async (e) => {
    e.preventDefault();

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
        "/api/auth/owner/register",
        payload,
        {
          timeout: 15000,
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setSuccessMessage(
        response.data?.message ||
          "Your owner account has been created successfully."
      );

      setFormData({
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

      setAgreeTerms(false);

      redirectTimerRef.current = setTimeout(() => {
        navigate("/owner/dashboard");
      }, 1200);

    } catch (error) {
      if (error.code === "ECONNABORTED") {
        setApiError("Request timed out. Please try again.");
      } else if (!error.response) {
        setApiError(
          "Unable to connect to the server. Please check your internet connection."
        );
      } else {
        setApiError(
          error.response.data?.message ||
            "Registration failed. Please check your details and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border px-4 py-3 outline-none transition-all duration-300 ${
      errors[field]
        ? "border-red-400 focus:ring-2 focus:ring-red-100"
        : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 hover:border-blue-300"
    }`;

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700";

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 animate-fade-in text-xs text-red-600" role="alert">
        {errors[name]}
      </p>
    ) : null;

  return (
    <div className="owner-page min-h-screen overflow-hidden bg-slate-50 px-4 py-8 sm:px-6 sm:py-10">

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
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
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
          animation: float 3s ease-in-out infinite;
        }

        .animate-modal {
          animation: modalIn 0.3s ease-out both;
        }

        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }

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

      <div className="mx-auto max-w-3xl">

        {/* Back to Home */}
        <div className="mb-7 animate-fade-in">
          <Link
            to="/get-started"
            className="group inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-gray-600 transition-all duration-300 hover:bg-white hover:text-blue-600 hover:shadow-md"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Go back
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8 animate-fade-up text-center">
          <div className="animate-float mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 text-3xl text-white shadow-xl shadow-blue-200">
            🏢
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Create Owner Account
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Register your PG or hostel and manage your properties
            from one powerful dashboard.
          </p>
        </div>

        {/* Form Card */}
        <div className="animate-scale-in rounded-2xl border border-gray-100 bg-white p-5 shadow-xl shadow-gray-200/60 transition-shadow duration-500 hover:shadow-2xl sm:p-8">

          <form onSubmit={handleSubmit} noValidate>

            {/* Personal Details */}
            <div className="animate-fade-up delay-100 mb-8">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-900">
                  Personal Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the details of the PG owner.
                </p>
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
                    aria-describedby="fullName-error"
                  />

                  <div id="fullName-error">
                    <ErrorText name="fullName" />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="mobile">
                    Mobile Number *
                  </label>

                  <div className="flex overflow-hidden rounded-xl border border-gray-200 transition-all duration-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                    <span className="flex items-center border-r border-gray-200 bg-gray-50 px-4 text-sm font-semibold text-gray-600">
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
                      className="w-full px-4 py-3 outline-none"
                      aria-invalid={!!errors.mobile}
                      aria-describedby="mobile-error"
                    />

                    {mobileValid && (
                      <span className="animate-fade-in flex items-center pr-4 text-green-600">
                        ✓
                      </span>
                    )}
                  </div>

                  <div className="mt-1 flex justify-between text-xs">
                    <span
                      id="mobile-error"
                      className={
                        errors.mobile
                          ? "text-red-600"
                          : mobileValid
                          ? "text-green-600"
                          : "text-gray-400"
                      }
                    >
                      {errors.mobile ||
                        (mobileValid
                          ? "Valid mobile number"
                          : "Enter a valid 10-digit Indian number")}
                    </span>

                    <span className="text-gray-400">
                      {formData.mobile.length}/10
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-gray-400">
                    Phone ownership should be verified through OTP
                    by the server.
                  </p>
                </div>
              </div>
            </div>

            <div className="my-8 border-t border-gray-100" />

            {/* Property Details */}
            <div className="animate-fade-up delay-200 mb-8">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-900">
                  Property Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Tell us about your PG or hostel business.
                </p>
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
                    aria-invalid={!!errors.pgName}
                    aria-describedby="pgName-error"
                  />

                  <div id="pgName-error">
                    <ErrorText name="pgName" />
                  </div>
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
                    className={inputClass("propertyType")}
                    aria-invalid={!!errors.propertyType}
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
                    aria-invalid={!!errors.numberOfProperties}
                    aria-describedby="property-count-error"
                  />

                  <div id="property-count-error">
                    <ErrorText name="numberOfProperties" />
                  </div>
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
                    aria-invalid={!!errors.city}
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
                    aria-invalid={!!errors.address}
                  />

                  <ErrorText name="address" />
                </div>
              </div>
            </div>

            <div className="my-8 border-t border-gray-100" />

            {/* Account Security */}
            <div className="animate-fade-up delay-300 mb-8">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-900">
                  Account Security
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Create a strong password for your account.
                </p>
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
                    aria-invalid={!!errors.password}
                    aria-describedby="password-error"
                  />

                  <div className="mt-3 space-y-1.5 text-xs">
                    {[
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
                    ].map((rule) => (
                      <p
                        key={rule.label}
                        className={`transition-colors duration-300 ${
                          rule.valid ? "text-green-600" : "text-gray-400"
                        }`}
                      >
                        {rule.valid ? "✓" : "○"} {rule.label}
                      </p>
                    ))}
                  </div>

                  <div id="password-error">
                    <ErrorText name="password" />
                  </div>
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
                    aria-invalid={!!errors.confirmPassword}
                    aria-describedby="confirm-password-error"
                  />

                  {formData.confirmPassword.length > 0 && (
                    <p
                      className={`mt-2 animate-fade-in text-xs ${
                        passwordsMatch ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {passwordsMatch
                        ? "✓ Passwords match"
                        : "Passwords do not match"}
                    </p>
                  )}

                  <div id="confirm-password-error">
                    <ErrorText name="confirmPassword" />
                  </div>
                </div>
              </div>
            </div>

            <div className="my-8 border-t border-gray-100" />

            {/* Terms */}
            <div className="animate-fade-up delay-400 mb-6">
              <div className="flex items-start gap-3">
                <input
                  ref={termsCheckboxRef}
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
                  className="mt-1 h-4 w-4 cursor-pointer accent-blue-600"
                  aria-invalid={!!errors.terms}
                />

                <label
                  htmlFor="agreeTerms"
                  className="text-sm leading-6 text-gray-600"
                >
                  I have read and agree to the{" "}
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Terms & Conditions
                  </button>
                  .
                </label>
              </div>

              {errors.terms && (
                <p className="mt-2 text-xs text-red-600" role="alert">
                  {errors.terms}
                </p>
              )}
            </div>

            {/* API Messages */}
            {apiError && (
              <div
                className="mb-5 animate-fade-in rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                role="alert"
              >
                {apiError}
              </div>
            )}

            {successMessage && (
              <div
                className="mb-5 animate-fade-in rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
                role="status"
              >
                {successMessage}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !!successMessage}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Owner Account
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </>
              )}
            </button>

            <p className="mt-5 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/owner/login"
                className="font-semibold text-blue-600 hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>

        <p className="mt-6 animate-fade-in text-center text-xs text-gray-400">
          Your information is used to create and manage your owner account.
        </p>
      </div>

      {/* Animated Terms Modal */}
      {showTerms && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fade-in"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowTerms(false);
            }
          }}
        >
          <div
            ref={termsModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="terms-title"
            className="animate-modal flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2
                  id="terms-title"
                  className="text-xl font-bold text-gray-900"
                >
                  Terms & Conditions
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Please read these terms before registering.
                </p>
              </div>

              <button
                ref={termsCloseRef}
                type="button"
                onClick={() => setShowTerms(false)}
                aria-label="Close terms and conditions"
                className="rounded-lg px-3 py-2 text-xl text-gray-500 transition-all duration-300 hover:rotate-90 hover:bg-gray-100 hover:text-gray-900"
              >
                ×
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-5 text-sm leading-6 text-gray-600">
              <section className="mb-5">
                <h3 className="mb-1 font-bold text-gray-900">
                  1. Account Registration
                </h3>
                <p>
                  You must provide accurate, complete and up-to-date
                  information while creating your owner account. You
                  are responsible for maintaining the accuracy of
                  your account details.
                </p>
              </section>

              <section className="mb-5">
                <h3 className="mb-1 font-bold text-gray-900">
                  2. Account Security
                </h3>
                <p>
                  You are responsible for keeping your login
                  credentials confidential and for activities carried
                  out through your account. Notify the platform if
                  you suspect unauthorized access.
                </p>
              </section>

              <section className="mb-5">
                <h3 className="mb-1 font-bold text-gray-900">
                  3. Property Information
                </h3>
                <p>
                  You must provide correct information about your
                  PG or hostel, including its name, address, type and
                  number of properties. You are responsible for
                  updating incorrect or outdated information.
                </p>
              </section>

              <section className="mb-5">
                <h3 className="mb-1 font-bold text-gray-900">
                  4. Acceptable Use
                </h3>
                <p>
                  You agree not to misuse the platform, attempt
                  unauthorized access, upload unlawful content or
                  interfere with the service or other users.
                </p>
              </section>

              <section className="mb-5">
                <h3 className="mb-1 font-bold text-gray-900">
                  5. Data and Privacy
                </h3>
                <p>
                  Account and property information will be handled
                  according to the platform's Privacy Policy. Do not
                  upload personal information about tenants unless
                  you have an appropriate lawful basis to do so.
                </p>
              </section>

              <section className="mb-5">
                <h3 className="mb-1 font-bold text-gray-900">
                  6. Service Availability
                </h3>
                <p>
                  We aim to keep the platform available and working
                  properly. Maintenance, updates, technical problems
                  or circumstances outside our control may
                  temporarily affect access.
                </p>
              </section>

              <section>
                <h3 className="mb-1 font-bold text-gray-900">
                  7. Account Suspension and Termination
                </h3>
                <p>
                  Accounts may be restricted or suspended where
                  there is suspected misuse, a security risk or a
                  violation of these terms, subject to applicable law.
                </p>
              </section>

              <div className="mt-6 rounded-xl bg-blue-50 p-4 text-xs leading-5 text-blue-800">
                By accepting these terms, you confirm that the
                information you provide is accurate and that you
                agree to use the platform responsibly.
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 p-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-all duration-300 hover:bg-gray-50"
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
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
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
