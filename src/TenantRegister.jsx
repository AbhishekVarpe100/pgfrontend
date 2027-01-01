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
    `neon-input w-full rounded-xl border px-4 py-3 text-white outline-none transition-all duration-300 ${
      errors[field]
        ? "border-red-500/70 focus:border-red-400 focus:ring-2 focus:ring-red-500/20"
        : "border-cyan-500/20 hover:border-cyan-400/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
    }`;

  const labelClass = "mb-2 block text-sm font-semibold text-slate-300";

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 text-xs text-red-400" role="alert">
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
    <div className="relative min-h-screen overflow-hidden bg-[#070b18] px-4 py-8 text-white sm:px-6 sm:py-12">

      <style>{`
        @keyframes neonFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes neonFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes neonFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        @keyframes neonPulse {
          0%, 100% {
            box-shadow: 0 0 12px rgba(34, 211, 238, 0.15);
          }
          50% {
            box-shadow: 0 0 25px rgba(34, 211, 238, 0.4);
          }
        }

        .tenant-fade-up {
          animation: neonFadeUp 0.65s ease-out both;
        }

        .tenant-fade-in {
          animation: neonFadeIn 0.4s ease-out both;
        }

        .tenant-float {
          animation: neonFloat 3s ease-in-out infinite;
        }

        .tenant-neon-pulse {
          animation: neonPulse 2.5s ease-in-out infinite;
        }

        .neon-input {
          background-color: #101a30 !important;
          color: #ffffff !important;
          color-scheme: dark;
          caret-color: #22d3ee;
          -webkit-text-fill-color: #ffffff !important;
        }

        .neon-input::placeholder {
          color: #64748b;
          -webkit-text-fill-color: #64748b;
        }

        .neon-input:-webkit-autofill,
        .neon-input:-webkit-autofill:hover,
        .neon-input:-webkit-autofill:focus {
          -webkit-text-fill-color: #ffffff !important;
          -webkit-box-shadow: 0 0 0 1000px #101a30 inset !important;
          transition: background-color 9999s ease-in-out 0s;
        }

        .neon-grid {
          background-image:
            linear-gradient(rgba(34, 211, 238, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.035) 1px, transparent 1px);
          background-size: 45px 45px;
        }

        .neon-card {
          background: linear-gradient(
            145deg,
            rgba(17, 27, 49, 0.96),
            rgba(10, 17, 34, 0.98)
          );
          border: 1px solid rgba(34, 211, 238, 0.16);
          box-shadow:
            0 0 40px rgba(0, 0, 0, 0.35),
            0 0 35px rgba(34, 211, 238, 0.045),
            inset 0 1px 0 rgba(255, 255, 255, 0.035);
        }

        .neon-button {
          background: linear-gradient(100deg, #0891b2, #2563eb 55%, #7c3aed);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.25);
        }

        .neon-button:hover:not(:disabled) {
          box-shadow:
            0 0 20px rgba(34, 211, 238, 0.35),
            0 8px 30px rgba(99, 102, 241, 0.3);
        }

        @media (prefers-reduced-motion: reduce) {
          .tenant-fade-up,
          .tenant-fade-in,
          .tenant-float,
          .tenant-neon-pulse {
            animation: none !important;
          }

          * {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 neon-grid" />

      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-xl">

        {/* Back to Home */}
        <div className="mb-7 tenant-fade-in">
          <Link
            to="/get-started"
            className="group inline-flex items-center gap-2 rounded-xl border border-transparent px-3 py-2 text-sm font-semibold text-slate-400 transition-all duration-300 hover:border-cyan-400/20 hover:bg-cyan-400/5 hover:text-cyan-300"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Go back
          </Link>
        </div>

        {/* Header */}
        <div className="mb-9 text-center tenant-fade-up">

          <div className="tenant-float tenant-neon-pulse mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 via-blue-500/15 to-purple-600/20 text-4xl shadow-[0_0_35px_rgba(34,211,238,0.15)]">
            🏠
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Tenant{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Registration
            </span>
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Join your PG and manage your stay from one place.
          </p>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_15px_rgba(34,211,238,0.4)]" />
        </div>

        {/* Progress */}
        <div className="mb-8 flex items-center justify-center gap-2 tenant-fade-up">
          {["Invitation", "Verification", "Account"].map((label, index) => {
            const number = index + 1;
            const active = step >= number;

            return (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-bold transition-all duration-300 ${
                      active
                        ? "border-cyan-400/60 bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                        : "border-slate-700 bg-slate-800/80 text-slate-500"
                    }`}
                  >
                    {step > number ? "✓" : number}
                  </div>

                  <span
                    className={`text-xs font-semibold transition-colors ${
                      active ? "text-cyan-300" : "text-slate-500"
                    }`}
                  >
                    {label}
                  </span>
                </div>

                {number !== 3 && (
                  <div
                    className={`mb-6 h-[2px] w-12 rounded-full transition-all duration-500 sm:w-20 ${
                      step > number
                        ? "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.7)]"
                        : "bg-slate-700"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Main Card */}
        <div className="neon-card rounded-3xl p-5 transition-all duration-300 sm:p-8">

          {/* STEP 1 */}
          {step === 1 && (
            <form
              onSubmit={validateInvitation}
              className="tenant-fade-up"
            >
              <div className="mb-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-xs font-semibold text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  STEP 01 / 03
                </div>

                <h2 className="text-xl font-bold text-white">
                  Enter Invitation Code
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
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

              <p className="mt-3 text-xs text-slate-500">
                Invitation codes are provided by your PG or hostel owner.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="neon-button mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Checking Invitation..." : "Verify Invitation →"}
              </button>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="tenant-fade-up">

              <div className="mb-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-xs font-semibold text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  STEP 02 / 03
                </div>

                <h2 className="text-xl font-bold text-white">
                  Verify Your Mobile
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  We will send a one-time password to verify your mobile number.
                </p>
              </div>

              {invitationInfo && (
                <div className="mb-6 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    ✓ Invitation Verified
                  </p>

                  <p className="mt-2 font-bold text-white">
                    {invitationInfo.propertyName || "Your invited PG"}
                  </p>

                  {invitationInfo.roomNumber && (
                    <p className="mt-1 text-sm text-slate-400">
                      Room: {invitationInfo.roomNumber}
                    </p>
                  )}

                  {invitationInfo.bedNumber && (
                    <p className="text-sm text-slate-400">
                      Bed: {invitationInfo.bedNumber}
                    </p>
                  )}
                </div>
              )}

              <label className={labelClass} htmlFor="mobile">
                Mobile Number *
              </label>

              <div className="flex overflow-hidden rounded-xl border border-cyan-500/20 bg-[#101a30] transition-all focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/20">
                <span className="flex items-center border-r border-cyan-500/20 bg-slate-800/70 px-4 text-sm font-bold text-cyan-300">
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
                  className="neon-input w-full px-4 py-3 outline-none"
                  aria-invalid={!!errors.mobile}
                />
              </div>

              <ErrorText name="mobile" />

              <button
                type="button"
                onClick={sendOtp}
                disabled={loading || !mobileValid}
                className="mt-5 w-full rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 font-bold text-cyan-300 transition-all duration-300 hover:border-cyan-300 hover:bg-cyan-400/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.12)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>

              {otpSessionId && (
                <form onSubmit={verifyOtp} className="mt-7 tenant-fade-in">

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

                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      OTP expires in{" "}
                      <strong className="font-bold text-cyan-300">
                        {formatTime(otpExpiry)}
                      </strong>
                    </span>

                    <button
                      type="button"
                      onClick={sendOtp}
                      disabled={loading || otpExpiry > 0}
                      className="font-bold text-cyan-300 transition-colors hover:text-white disabled:text-slate-600"
                    >
                      Resend OTP
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || otp.length !== 6 || otpExpiry <= 0}
                    className="neon-button mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40"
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
                className="mt-6 w-full text-sm font-semibold text-slate-400 transition-colors hover:text-cyan-300"
              >
                ← Change Invitation Code
              </button>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <form onSubmit={handleRegister} className="tenant-fade-up">

              <div className="mb-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-xs font-semibold text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  STEP 03 / 03
                </div>

                <h2 className="text-xl font-bold text-white">
                  Create Your Account
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Your mobile number has been verified. Complete your account details.
                </p>
              </div>

              {/* Verified Mobile */}
              <div className="mb-6 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15">
                    ✓
                  </span>
                  Mobile Number Verified
                </div>

                <p className="mt-2 text-sm text-slate-300">
                  +91 {mobile}
                </p>
              </div>

              {/* Full Name */}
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

              {/* Password */}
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

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {passwordRules.map((rule) => (
                    <p
                      key={rule.label}
                      className={`flex items-center gap-2 text-xs transition-colors ${
                        rule.valid ? "text-emerald-400" : "text-slate-500"
                      }`}
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/5">
                        {rule.valid ? "✓" : "○"}
                      </span>
                      {rule.label}
                    </p>
                  ))}
                </div>

                <ErrorText name="password" />
              </div>

              {/* Confirm Password */}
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
                  <p
                    className={`mt-2 flex items-center gap-2 text-xs ${
                      passwordsMatch ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    <span>{passwordsMatch ? "✓" : "!"}</span>
                    {passwordsMatch
                      ? "Passwords match"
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
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-cyan-400"
                  />

                  <label
                    htmlFor="agreeTerms"
                    className="text-sm leading-6 text-slate-400"
                  >
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      target="_blank"
                      className="font-bold text-cyan-300 transition-colors hover:text-white hover:underline"
                    >
                      Terms & Conditions
                    </Link>
                    {" "}and Privacy Policy.
                  </label>
                </div>

                <ErrorText name="terms" />
              </div>

              <p className="mb-6 text-xs leading-5 text-slate-500">
                Your PG, room and bed details will be connected through your invitation.
              </p>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || !!successMessage}
                className="neon-button group flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50"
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

          {/* API Error */}
          {apiError && (
            <div
              className="mt-5 rounded-xl border border-red-400/25 bg-red-500/10 p-4 text-sm leading-6 text-red-300 tenant-fade-in"
              role="alert"
            >
              <div className="flex items-start gap-2">
                <span className="font-bold">!</span>
                {apiError}
              </div>
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div
              className="mt-5 rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm leading-6 text-emerald-300 tenant-fade-in"
              role="status"
            >
              <div className="flex items-start gap-2">
                <span className="font-bold">✓</span>
                {successMessage}
              </div>
            </div>
          )}

          {/* Login */}
          <div className="mt-8 border-t border-slate-700/60 pt-6 text-center">
            <p className="text-sm text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-cyan-300 transition-colors hover:text-white hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs leading-5 text-slate-500">
          <span className="text-cyan-400">◆</span>{" "}
          Your information is securely used to manage your tenant account.
        </p>
      </div>
    </div>
  );
}

export default TenantRegister;