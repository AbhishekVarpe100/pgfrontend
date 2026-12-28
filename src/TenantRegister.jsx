
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function TenantRegister() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [invitationValid, setInvitationValid] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [invitationInfo, setInvitationInfo] = useState(null);

  const [invitationCode, setInvitationCode] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSessionId, setOtpSessionId] = useState("");
  const [verificationToken, setVerificationToken] = useState("");

  const [otpExpiry, setOtpExpiry] = useState(0);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    password: "",
    confirmPassword: "",
  });

  const redirectTimerRef = useRef(null);

  const mobileValid = /^[6-9]\d{9}$/.test(mobile);

  const passwordValid =
    formData.password.length >= 8 &&
    /[A-Z]/.test(formData.password) &&
    /[a-z]/.test(formData.password) &&
    /\d/.test(formData.password) &&
    /[^A-Za-z0-9]/.test(formData.password);

  const passwordsMatch =
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;

  useEffect(() => {
    if (otpExpiry <= 0) return;

    const timer = setInterval(() => {
      setOtpExpiry((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [otpExpiry > 0]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const clearMessages = () => {
    setApiError("");
    setSuccessMessage("");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      ...(name === "password" || name === "confirmPassword"
        ? { password: "", confirmPassword: "" }
        : {}),
    }));

    clearMessages();
  };

  // STEP 1: Validate invitation code
  const validateInvitation = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!invitationCode.trim()) {
      setErrors({ invitationCode: "Please enter your invitation code." });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "/api/auth/tenant/validate-invitation",
        {
          invitationCode: invitationCode.trim(),
        },
        { timeout: 15000 }
      );

      if (!response.data?.valid) {
        setApiError("This invitation code is invalid or expired.");
        return;
      }

      setInvitationValid(true);
      setInvitationInfo(response.data.invitation || null);
      setErrors({});
      setStep(2);
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          "Unable to validate invitation. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Send OTP
  const sendOtp = async () => {
    clearMessages();

    if (!mobileValid) {
      setErrors({
        mobile: "Enter a valid 10-digit Indian mobile number.",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "/api/auth/send-otp",
        {
          mobile,
          purpose: "tenant_registration",
        },
        { timeout: 15000 }
      );

      setOtpSessionId(response.data?.otpSessionId || "");
      setOtp("");
      setOtpExpiry(300);
      setErrors({});
      setSuccessMessage("OTP sent successfully to your mobile number.");
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          "Unable to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP
  const verifyOtp = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!/^\d{6}$/.test(otp)) {
      setErrors({ otp: "Enter the valid 6-digit OTP." });
      return;
    }

    if (otpExpiry <= 0) {
      setApiError("OTP has expired. Please request a new OTP.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "/api/auth/verify-otp",
        {
          mobile,
          otp,
          purpose: "tenant_registration",
          otpSessionId,
        },
        { timeout: 15000 }
      );

      if (!response.data?.verified || !response.data?.verificationToken) {
        setApiError("OTP verification failed. Please try again.");
        return;
      }

      setVerificationToken(response.data.verificationToken);
      setOtpVerified(true);
      setErrors({});
      setSuccessMessage("Mobile number verified successfully.");

      setTimeout(() => {
        setSuccessMessage("");
        setStep(3);
      }, 700);
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          "Incorrect OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: Validate account details
  const validateDetails = () => {
    const newErrors = {};

    const fullName = formData.fullName.trim();

    if (!fullName) {
      newErrors.fullName = "Please enter your full name.";
    } else if (fullName.length < 2 || fullName.length > 80) {
      newErrors.fullName = "Name must be between 2 and 80 characters.";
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
      newErrors.terms = "Please accept the Terms & Conditions.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // STEP 3: Register tenant
  const handleRegister = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!invitationValid || !otpVerified || !verificationToken) {
      setApiError("Please complete invitation and mobile verification first.");
      return;
    }

    if (!validateDetails()) return;

    setLoading(true);

    try {
      const payload = {
        fullName: formData.fullName.trim(),
        mobile,
        invitationCode: invitationCode.trim(),
        password: formData.password,
        verificationToken,
        acceptedTerms: true,
        termsVersion: "1.0",
      };

      const response = await axios.post(
        "/api/auth/register",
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
          "Tenant account created successfully!"
      );

      setFormData({
        fullName: "",
        password: "",
        confirmPassword: "",
      });

      redirectTimerRef.current = setTimeout(() => {
        navigate("/tenant/dashboard");
      }, 1200);
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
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

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 text-xs text-red-600" role="alert">
        {errors[name]}
      </p>
    ) : null;

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        .tenant-fade-up {
          animation: fadeUp 0.65s ease-out both;
        }

        .tenant-fade-in {
          animation: fadeIn 0.4s ease-out both;
        }

        .tenant-float {
          animation: float 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .tenant-fade-up,
          .tenant-fade-in,
          .tenant-float {
            animation: none !important;
          }

          * {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-xl">

        {/* Back to Home */}
        <div className="mb-7 tenant-fade-in">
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
        <div className="mb-8 text-center tenant-fade-up">
          <div className="tenant-float mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 text-3xl text-white shadow-xl shadow-blue-200">
            🏠
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Tenant Registration
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Join your PG and manage your stay from one place.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-7 flex items-center justify-center gap-2 tenant-fade-up">
          {["Invitation", "Verification", "Account"].map((label, index) => {
            const number = index + 1;
            const active = step >= number;

            return (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
                      active
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step > number ? "✓" : number}
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      active ? "text-blue-600" : "text-gray-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>

                {number !== 3 && (
                  <div
                    className={`mb-6 h-1 w-12 rounded-full transition-colors duration-500 sm:w-20 ${
                      step > number ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Main Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xl shadow-gray-200/60 transition-all duration-300 sm:p-8">

          {/* STEP 1 */}
          {step === 1 && (
            <form
              onSubmit={validateInvitation}
              className="tenant-fade-up"
            >
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Enter Invitation Code
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Ask your PG owner for an invitation code to join their property.
                </p>
              </div>

              <label className={labelClass} htmlFor="invitationCode">
                Invitation Code *
              </label>

              <input
                id="invitationCode"
                type="text"
                value={invitationCode}
                onChange={(e) => {
                  setInvitationCode(e.target.value.toUpperCase());
                  setErrors({});
                  clearMessages();
                }}
                placeholder="Enter your invitation code"
                maxLength={50}
                autoComplete="off"
                className={inputClass("invitationCode")}
                aria-invalid={!!errors.invitationCode}
              />

              <ErrorText name="invitationCode" />

              <p className="mt-3 text-xs text-gray-400">
                Invitation codes are provided by your PG or hostel owner.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:opacity-60"
              >
                {loading ? "Checking Invitation..." : "Verify Invitation →"}
              </button>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="tenant-fade-up">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Verify Your Mobile
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  We will send a one-time password to verify your mobile number.
                </p>
              </div>

              {invitationInfo && (
                <div className="mb-6 rounded-xl border border-green-100 bg-green-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                    Invitation verified
                  </p>

                  <p className="mt-1 font-bold text-gray-900">
                    {invitationInfo.propertyName || "Your invited PG"}
                  </p>

                  {invitationInfo.roomNumber && (
                    <p className="mt-1 text-sm text-gray-600">
                      Room: {invitationInfo.roomNumber}
                    </p>
                  )}

                  {invitationInfo.bedNumber && (
                    <p className="text-sm text-gray-600">
                      Bed: {invitationInfo.bedNumber}
                    </p>
                  )}
                </div>
              )}

              <label className={labelClass} htmlFor="mobile">
                Mobile Number *
              </label>

              <div className="flex overflow-hidden rounded-xl border border-gray-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                <span className="flex items-center border-r border-gray-200 bg-gray-50 px-4 text-sm font-semibold text-gray-600">
                  +91
                </span>

                <input
                  id="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, "").slice(0, 10));
                    setErrors({});
                    setOtpSessionId("");
                    setOtpExpiry(0);
                    setOtpVerified(false);
                    setVerificationToken("");
                    clearMessages();
                  }}
                  className="w-full px-4 py-3 outline-none"
                  aria-invalid={!!errors.mobile}
                />
              </div>

              <ErrorText name="mobile" />

              <button
                type="button"
                onClick={sendOtp}
                disabled={loading || !mobileValid}
                className="mt-5 w-full rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 font-semibold text-blue-700 transition-all duration-300 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>

              {otpSessionId && (
                <form onSubmit={verifyOtp} className="mt-6 tenant-fade-in">
                  <label className={labelClass} htmlFor="otp">
                    Enter 6-Digit OTP *
                  </label>

                  <input
                    id="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                      setErrors({});
                      clearMessages();
                    }}
                    className={`${inputClass("otp")} text-center text-xl font-bold tracking-[0.5em]`}
                    aria-invalid={!!errors.otp}
                  />

                  <ErrorText name="otp" />

                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-gray-500">
                      OTP expires in{" "}
                      <strong className="text-blue-600">
                        {formatTime(otpExpiry)}
                      </strong>
                    </span>

                    <button
                      type="button"
                      onClick={sendOtp}
                      disabled={loading || otpExpiry > 0}
                      className="font-semibold text-blue-600 hover:underline disabled:text-gray-400 disabled:no-underline"
                    >
                      Resend OTP
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || otp.length !== 6 || otpExpiry <= 0}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? "Verifying..." : "Verify OTP →"}
                  </button>
                </form>
              )}

              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setOtpSessionId("");
                  setOtpExpiry(0);
                  clearMessages();
                }}
                className="mt-5 w-full text-sm font-semibold text-gray-500 transition-colors hover:text-blue-600"
              >
                ← Change Invitation Code
              </button>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <form onSubmit={handleRegister} className="tenant-fade-up">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Create Your Account
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Your mobile number has been verified. Complete your account details.
                </p>
              </div>

              <div className="mb-5 rounded-xl border border-green-100 bg-green-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
                  <span>✓</span>
                  Mobile number verified
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  +91 {mobile}
                </p>
              </div>

              <div className="mb-5">
                <label className={labelClass} htmlFor="fullName">
                  Full Name *
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleFormChange}
                  className={inputClass("fullName")}
                  aria-invalid={!!errors.fullName}
                />

                <ErrorText name="fullName" />
              </div>

              <div className="mb-5">
                <label className={labelClass} htmlFor="password">
                  Password *
                </label>

                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleFormChange}
                  className={inputClass("password")}
                  aria-invalid={!!errors.password}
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
                      className={rule.valid ? "text-green-600" : "text-gray-400"}
                    >
                      {rule.valid ? "✓" : "○"} {rule.label}
                    </p>
                  ))}
                </div>

                <ErrorText name="password" />
              </div>

              <div className="mb-6">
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
                  onChange={handleFormChange}
                  className={inputClass("confirmPassword")}
                  aria-invalid={!!errors.confirmPassword}
                />

                {formData.confirmPassword && (
                  <p className={`mt-2 text-xs ${
                    passwordsMatch ? "text-green-600" : "text-red-500"
                  }`}>
                    {passwordsMatch
                      ? "✓ Passwords match"
                      : "Passwords do not match"}
                  </p>
                )}

                <ErrorText name="confirmPassword" />
              </div>

              {/* Terms */}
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
                    className="mt-1 h-4 w-4 accent-blue-600"
                  />

                  <label
                    htmlFor="agreeTerms"
                    className="text-sm leading-6 text-gray-600"
                  >
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      target="_blank"
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      Terms & Conditions
                    </Link>
                    {" "}and Privacy Policy.
                  </label>
                </div>

                <ErrorText name="terms" />
              </div>

              <p className="mb-5 text-xs leading-5 text-gray-400">
                Your PG, room and bed details will be connected through your invitation.
              </p>

              <button
                type="submit"
                disabled={loading || !!successMessage}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Tenant Account
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* API Messages */}
          {apiError && (
            <div
              className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 tenant-fade-in"
              role="alert"
            >
              {apiError}
            </div>
          )}

          {successMessage && (
            <div
              className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 tenant-fade-in"
              role="status"
            >
              {successMessage}
            </div>
          )}

          <div className="mt-7 border-t border-gray-100 pt-5 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/tenant/login"
                className="font-semibold text-blue-600 hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Your information is securely used to manage your tenant account.
        </p>
      </div>
    </div>
  );
}

export default TenantRegister;
