import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function TenantRegister() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [ownerCode, setOwnerCode] = useState("");
  const [ownerCodeVerificationToken, setOwnerCodeVerificationToken] =
    useState("");

  const [verifiedOwner, setVerifiedOwner] = useState(null);

  const initialFormData = {
    fullName: "",
    email: "",
    contactNumber: "",
    emergencyContactNumber: "",
    homeAddress: "",
    password: "",
    confirmPassword: "",
    idProofType: "",
    idProofFront: null,
    idProofBack: null,
  };

  const [formData, setFormData] = useState(initialFormData);

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [previews, setPreviews] = useState({
    idProofFront: "",
    idProofBack: "",
  });

  // ============================================
  // PASSWORD VALIDATION
  // ============================================

  const passwordValid =
    formData.password.length >= 8 &&
    /[A-Z]/.test(formData.password) &&
    /[a-z]/.test(formData.password) &&
    /\d/.test(formData.password) &&
    /[^A-Za-z0-9]/.test(formData.password);

  const passwordsMatch =
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;

  // ============================================
  // MESSAGE HANDLING
  // ============================================

  const clearMessages = () => {
    setApiError("");
    setSuccessMessage("");
  };

  // ============================================
  // IMAGE PREVIEW CLEANUP
  // ============================================

  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [previews]);

  const allowedImageTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  const maxFileSize = 5 * 1024 * 1024;

  // ============================================
  // IMAGE UPLOAD HANDLING
  // ============================================

  const handleFileChange = (e, field) => {
    const file = e.target.files?.[0];

    if (!file) return;

    clearMessages();

    if (!allowedImageTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        [field]: "Only JPG, JPEG, PNG and WEBP images are allowed.",
      }));

      e.target.value = "";
      return;
    }

    if (file.size > maxFileSize) {
      setErrors((prev) => ({
        ...prev,
        [field]: "Image size must not exceed 5 MB.",
      }));

      e.target.value = "";
      return;
    }

    setPreviews((prev) => ({
      ...prev,
      [field]: URL.createObjectURL(file),
    }));

    setFormData((prev) => ({
      ...prev,
      [field]: file,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const removeFile = (field) => {
    setPreviews((prev) => ({
      ...prev,
      [field]: "",
    }));

    setFormData((prev) => ({
      ...prev,
      [field]: null,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  // ============================================
  // FORM CHANGE HANDLING
  // ============================================

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    if (
      name === "contactNumber" ||
      name === "emergencyContactNumber"
    ) {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      ...(name === "password" || name === "confirmPassword"
        ? {
            password: "",
            confirmPassword: "",
          }
        : {}),
    }));

    clearMessages();
  };

  // ============================================
  // STEP 1: VERIFY OWNER CODE
  // ============================================

  const verifyOwnerCode = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!/^\d{6}$/.test(ownerCode)) {
      setErrors({
        ownerCode: "Please enter a valid 6-digit owner verification code.",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/tenant/verify-owner-code",
        {
          code: Number(ownerCode),
        },
        {
          timeout: 15000,
        }
      );

      if (
        !response.data?.success ||
        !response.data?.verified ||
        !response.data?.ownerCodeVerificationToken
      ) {
        setApiError(
          response.data?.message || "Owner verification failed."
        );
        return;
      }

      setOwnerCodeVerificationToken(
        response.data.ownerCodeVerificationToken
      );

      setVerifiedOwner(response.data.owner || null);

      setErrors({});
      setSuccessMessage("PG owner verified successfully!");

      setStep(2);
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          (error.code === "ECONNABORTED"
            ? "Request timed out. Please try again."
            : "Invalid or expired owner verification code. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // STEP 2: VALIDATE ACCOUNT DETAILS
  // ============================================

  const validateDetails = () => {
    const newErrors = {};

    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const homeAddress = formData.homeAddress.trim();

    if (!fullName) {
      newErrors.fullName = "Please enter your full name.";
    } else if (fullName.length < 2 || fullName.length > 80) {
      newErrors.fullName =
        "Name must be between 2 and 80 characters.";
    }

    if (!email) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.contactNumber) {
      newErrors.contactNumber =
        "Please enter your contact number.";
    } else if (!/^[6-9]\d{9}$/.test(formData.contactNumber)) {
      newErrors.contactNumber =
        "Please enter a valid 10-digit Indian mobile number.";
    }

    if (!formData.emergencyContactNumber) {
      newErrors.emergencyContactNumber =
        "Please enter an emergency contact number.";
    } else if (
      !/^[6-9]\d{9}$/.test(formData.emergencyContactNumber)
    ) {
      newErrors.emergencyContactNumber =
        "Please enter a valid 10-digit Indian mobile number.";
    }

    if (!homeAddress) {
      newErrors.homeAddress =
        "Please enter your home address.";
    } else if (homeAddress.length < 10) {
      newErrors.homeAddress =
        "Home address must contain at least 10 characters.";
    } else if (homeAddress.length > 500) {
      newErrors.homeAddress =
        "Home address cannot exceed 500 characters.";
    }

    if (!passwordValid) {
      newErrors.password =
        "Use at least 8 characters with uppercase, lowercase, number and special character.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (!passwordsMatch) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    if (!formData.idProofType) {
      newErrors.idProofType =
        "Please select your ID proof type.";
    }

    if (!formData.idProofFront) {
      newErrors.idProofFront =
        "Please upload the front side of your ID proof.";
    }

    if (!formData.idProofBack) {
      newErrors.idProofBack =
        "Please upload the back side of your ID proof.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ============================================
  // STEP 2: REGISTER TENANT
  // ============================================

  const handleRegister = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!ownerCodeVerificationToken) {
      setApiError(
        "Owner verification is missing. Please verify your PG owner again."
      );

      setStep(1);
      return;
    }

    if (!validateDetails()) return;

    setLoading(true);

    try {
      const payload = new FormData();

      payload.append("fullName", formData.fullName.trim());
      payload.append(
        "email",
        formData.email.trim().toLowerCase()
      );

      payload.append(
        "contactNumber",
        formData.contactNumber
      );

      payload.append(
        "emergencyContactNumber",
        formData.emergencyContactNumber
      );

      payload.append(
        "homeAddress",
        formData.homeAddress.trim()
      );

      payload.append("password", formData.password);

      payload.append(
        "ownerCodeVerificationToken",
        ownerCodeVerificationToken
      );

      payload.append("idProofType", formData.idProofType);

      payload.append(
        "idProofFront",
        formData.idProofFront
      );

      payload.append(
        "idProofBack",
        formData.idProofBack
      );

      const response = await axios.post(
        "http://localhost:3000/api/tenant/register",
        payload,
        {
          timeout: 30000,
          withCredentials: true,
        }
      );

      setSuccessMessage(
        response.data?.message ||
          "Tenant account created successfully!"
      );

      setFormData(initialFormData);

      setOwnerCode("");
      setOwnerCodeVerificationToken("");
      setVerifiedOwner(null);

      setPreviews({
        idProofFront: "",
        idProofBack: "",
      });

      setTimeout(() => {
        navigate("/tenant/dashboard");
      }, 1200);
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          (error.code === "ECONNABORTED"
            ? "Registration request timed out. Please try again."
            : "Registration failed. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // ARCTIC SKY LIGHT THEME
  // ============================================

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
        : "border-slate-200 hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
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

  // ============================================
  // ID PROOF UPLOAD FIELD
  // ============================================

  const renderUploadField = (field, label) => (
    <div className="mb-5">
      <label className={labelClass} htmlFor={field}>
        {label} *
      </label>

      <div className="rounded-2xl border border-dashed border-blue-200 bg-[#F8FBFF] p-4 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50/60">
        {previews[field] ? (
          <div className="space-y-3">
            <img
              src={previews[field]}
              alt={`${label} preview`}
              className="h-40 w-full rounded-xl border border-slate-200 bg-white object-contain"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <span>✓</span>
                Image selected
              </span>

              <button
                type="button"
                onClick={() => removeFile(field)}
                className="text-xs font-semibold text-red-500 transition hover:text-red-700"
              >
                Remove image
              </button>
            </div>
          </div>
        ) : (
          <label
            htmlFor={field}
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl py-6 text-center transition hover:bg-blue-50"
          >
            <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              📁
            </span>

            <span className="text-sm font-bold text-blue-700">
              Click to upload image
            </span>

            <span className="mt-2 text-xs text-slate-500">
              JPG, PNG or WEBP · Maximum 5 MB
            </span>
          </label>
        )}

        <input
          id={field}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => handleFileChange(e, field)}
          className="hidden"
        />
      </div>

      <ErrorText name={field} />
    </div>
  );

  // ============================================
  // UI
  // ============================================

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F4FAFF] px-4 py-8 text-slate-800 sm:px-6 sm:py-12">
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .tenant-fade-up {
          animation: fadeUp 0.55s ease-out both;
        }

        .arctic-card {
          background: rgba(255, 255, 255, 0.96);
          border: 1px solid rgba(191, 219, 254, 0.75);
          box-shadow:
            0 20px 60px rgba(37, 99, 235, 0.07),
            0 4px 14px rgba(59, 130, 246, 0.04);
        }

        .arctic-button {
          background: linear-gradient(110deg, #2563EB, #3B82F6 55%, #38BDF8);
          box-shadow: 0 8px 22px rgba(37, 99, 235, 0.20);
          transition: all 0.25s ease;
        }

        .arctic-button:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 12px 28px rgba(37, 99, 235, 0.28);
        }

        .arctic-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .arctic-button:disabled {
          box-shadow: none;
        }

        .arctic-input:-webkit-autofill,
        .arctic-input:-webkit-autofill:hover,
        .arctic-input:-webkit-autofill:focus {
          -webkit-text-fill-color: #1e293b;
          transition: background-color 9999s ease-in-out 0s;
        }

        @media (prefers-reduced-motion: reduce) {
          .tenant-fade-up {
            animation: none;
          }

          .arctic-button {
            transition: none;
          }
        }
      `}</style>

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.055) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-sky-300/20 blur-[110px]" />

        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-blue-300/20 blur-[120px]" />

        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-200/20 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-xl">
        {/* Back */}
        <div className="mb-7">
          <Link
            to="/get-started"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-white hover:text-blue-600 hover:shadow-sm"
          >
            <span>←</span>
            Go back
          </Link>
        </div>

        {/* Header */}
        <div className="mb-9 text-center tenant-fade-up">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-200 bg-gradient-to-br from-white via-blue-50 to-sky-100 text-4xl shadow-[0_10px_30px_rgba(59,130,246,0.12)]">
            🏠
          </div>

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            <span className="text-xs font-bold tracking-wide text-blue-700">
              PGManager Registration
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Tenant{" "}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 bg-clip-text text-transparent">
              Registration
            </span>
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Join your PG and manage your stay from one place.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8 flex items-center justify-center gap-4">
          {["Owner Verification", "Account"].map((label, index) => {
            const number = index + 1;
            const active = step >= number;

            return (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-bold transition-all duration-300 ${
                      active
                        ? "border-blue-500 bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-200"
                        : "border-slate-200 bg-white text-slate-400"
                    }`}
                  >
                    {step > number ? "✓" : number}
                  </div>

                  <span
                    className={`text-xs font-semibold ${
                      active ? "text-blue-700" : "text-slate-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>

                {number !== 2 && (
                  <div
                    className={`mb-6 h-[2px] w-12 rounded-full transition-colors duration-300 sm:w-20 ${
                      step > number ? "bg-blue-500" : "bg-blue-100"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Main Card */}
        <div className="arctic-card rounded-3xl p-5 sm:p-8">
          {/* STEP 1 */}
          {step === 1 && (
            <form onSubmit={verifyOwnerCode} className="tenant-fade-up">
              <div className="mb-7">
                <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-600">
                  STEP 01 / 02
                </p>

                <h2 className="text-xl font-extrabold text-slate-900">
                  Verify Your PG Owner
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Ask your PG owner for the six-digit verification code
                  displayed in their dashboard.
                </p>
              </div>

              <label className={labelClass} htmlFor="ownerCode">
                Owner Verification Code *
              </label>

              <input
                id="ownerCode"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={ownerCode}
                onChange={(e) => {
                  setOwnerCode(
                    e.target.value.replace(/\D/g, "").slice(0, 6)
                  );

                  setErrors({});
                  clearMessages();
                }}
                className={`${inputClass(
                  "ownerCode"
                )} text-center text-2xl font-bold tracking-[0.6em]`}
                aria-invalid={!!errors.ownerCode}
              />

              <ErrorText name="ownerCode" />

              <p className="mt-3 text-xs leading-5 text-slate-400">
                This verification code expires after five minutes.
                Ask your owner to generate a new code if it expires.
              </p>

              <button
                type="submit"
                disabled={loading || ownerCode.length !== 6}
                className="arctic-button mt-8 w-full rounded-xl px-6 py-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Verifying Owner..." : "Verify Owner →"}
              </button>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={handleRegister} className="tenant-fade-up">
              <div className="mb-7">
                <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-600">
                  STEP 02 / 02
                </p>

                <h2 className="text-xl font-extrabold text-slate-900">
                  Create Your Account
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Your PG owner has been verified. Complete your account
                  details and upload your identity proof.
                </p>
              </div>

              {/* Verified Owner */}
              <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                    ✓
                  </span>

                  <p className="font-bold text-emerald-700">
                    Owner Verified
                  </p>
                </div>

                {verifiedOwner?.pgName && (
                  <p className="mt-3 text-sm text-slate-600">
                    PG:{" "}
                    <span className="font-semibold text-slate-800">
                      {verifiedOwner.pgName}
                    </span>
                  </p>
                )}

                {verifiedOwner?.fullName && (
                  <p className="mt-1 text-sm text-slate-500">
                    Owner: {verifiedOwner.fullName}
                  </p>
                )}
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
                />

                <ErrorText name="fullName" />
              </div>

              {/* Email Address */}
              <div className="mb-5">
                <label className={labelClass} htmlFor="email">
                  Email Address *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleFormChange}
                  className={inputClass("email")}
                />

                <ErrorText name="email" />
              </div>

              {/* Contact Number */}
              <div className="mb-5">
                <label className={labelClass} htmlFor="contactNumber">
                  Contact Number *
                </label>

                <input
                  id="contactNumber"
                  name="contactNumber"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  placeholder="Enter your 10-digit mobile number"
                  value={formData.contactNumber}
                  onChange={handleFormChange}
                  className={inputClass("contactNumber")}
                />

                <p className="mt-2 text-xs text-slate-400">
                  Enter your personal mobile number for account
                  communication.
                </p>

                <ErrorText name="contactNumber" />
              </div>

              {/* Emergency Contact Number */}
              <div className="mb-5">
                <label
                  className={labelClass}
                  htmlFor="emergencyContactNumber"
                >
                  Emergency Contact Number *
                </label>

                <input
                  id="emergencyContactNumber"
                  name="emergencyContactNumber"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={10}
                  placeholder="Enter alternate 10-digit mobile number"
                  value={formData.emergencyContactNumber}
                  onChange={handleFormChange}
                  className={inputClass("emergencyContactNumber")}
                />

                <p className="mt-2 text-xs text-slate-400">
                  Enter a family member's or trusted person's mobile number.
                </p>

                <ErrorText name="emergencyContactNumber" />
              </div>

              {/* Home Address */}
              <div className="mb-5">
                <label className={labelClass} htmlFor="homeAddress">
                  Permanent Home Address *
                </label>

                <textarea
                  id="homeAddress"
                  name="homeAddress"
                  rows={4}
                  maxLength={500}
                  placeholder="Enter your complete home address, including house number, street, area, city, state and PIN code"
                  value={formData.homeAddress}
                  onChange={handleFormChange}
                  className={`${inputClass(
                    "homeAddress"
                  )} min-h-[110px] resize-y`}
                />

                <div className="mt-2 flex justify-between gap-3">
                  <p className="text-xs text-slate-400">
                    Enter your permanent residential address.
                  </p>

                  <p className="shrink-0 text-xs text-slate-400">
                    {formData.homeAddress.length}/500
                  </p>
                </div>

                <ErrorText name="homeAddress" />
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
                />

                <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl bg-[#F8FBFF] p-4 sm:grid-cols-2">
                  {passwordRules.map((rule) => (
                    <p
                      key={rule.label}
                      className={`flex items-center gap-2 text-xs font-medium ${
                        rule.valid
                          ? "text-emerald-600"
                          : "text-slate-400"
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${
                          rule.valid
                            ? "bg-emerald-100"
                            : "bg-slate-100"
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

              {/* Confirm Password */}
              <div className="mb-6">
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
                  onChange={handleFormChange}
                  className={inputClass("confirmPassword")}
                />

                {formData.confirmPassword && (
                  <p
                    className={`mt-2 text-xs font-semibold ${
                      passwordsMatch
                        ? "text-emerald-600"
                        : "text-red-500"
                    }`}
                  >
                    {passwordsMatch
                      ? "✓ Passwords match"
                      : "! Passwords do not match"}
                  </p>
                )}

                <ErrorText name="confirmPassword" />
              </div>

              {/* ID PROOF */}
              <div className="mb-7 border-t border-blue-100 pt-7">
                <div className="mb-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    🪪
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900">
                    Identity Verification
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Select one identity document and upload clear photos
                    of both its front and back sides.
                  </p>
                </div>

                {/* ID Proof Type */}
                <div className="mb-5">
                  <label className={labelClass} htmlFor="idProofType">
                    Select ID Proof *
                  </label>

                  <select
                    id="idProofType"
                    name="idProofType"
                    value={formData.idProofType}
                    onChange={handleFormChange}
                    className={inputClass("idProofType")}
                  >
                    <option value="" className="bg-white text-slate-800">
                      Select your ID proof
                    </option>

                    <option
                      value="Aadhaar Card"
                      className="bg-white text-slate-800"
                    >
                      Aadhaar Card
                    </option>

                    <option
                      value="PAN Card"
                      className="bg-white text-slate-800"
                    >
                      PAN Card
                    </option>
                  </select>

                  <ErrorText name="idProofType" />
                </div>

                {/* Front Image */}
                {renderUploadField(
                  "idProofFront",
                  "Front Side Photo"
                )}

                {/* Back Image */}
                {renderUploadField(
                  "idProofBack",
                  "Back Side Photo"
                )}

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">🔒</span>

                    <p className="text-xs leading-5 text-amber-800">
                      Please upload clear, readable images. Your identity
                      documents contain sensitive personal information.
                      They should only be accessible to authorised users.
                    </p>
                  </div>
                </div>
              </div>

              <p className="mb-6 rounded-xl bg-blue-50/70 px-4 py-3 text-xs leading-5 text-slate-500">
                Your tenant account will be associated with the verified
                PG owner.
              </p>

              {/* Register */}
              <button
                type="submit"
                disabled={loading || !!successMessage}
                className="arctic-button w-full rounded-xl px-6 py-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Creating Account..."
                  : "Create Tenant Account →"}
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setStep(1);
                  setOwnerCode("");
                  setOwnerCodeVerificationToken("");
                  setVerifiedOwner(null);
                  setErrors({});
                  clearMessages();
                }}
                className="mt-6 w-full rounded-xl py-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 disabled:cursor-not-allowed"
              >
                ← Back to Owner Verification
              </button>
            </form>
          )}

          {/* API Error */}
          {apiError && (
            <div
              className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
              role="alert"
            >
              <div className="flex items-start gap-2">
                <span>!</span>
                <span>{apiError}</span>
              </div>
            </div>
          )}

          {/* Success */}
          {successMessage && (
            <div
              className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700"
              role="status"
            >
              <div className="flex items-start gap-2">
                <span>✓</span>
                <span>{successMessage}</span>
              </div>
            </div>
          )}

          {/* Login Link */}
          <div className="mt-8 border-t border-blue-100 pt-6 text-center">
            <p className="text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-blue-600 transition hover:text-sky-600 hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs leading-5 text-slate-400">
          <span className="mr-1 text-sky-500">◆</span>
          Your information is securely used to manage your tenant account.
        </p>
      </div>
    </div>
  );
}

export default TenantRegister;