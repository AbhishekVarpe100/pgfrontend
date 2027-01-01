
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

    // Full Name
    if (!fullName) {
      newErrors.fullName = "Please enter your full name.";
    } else if (fullName.length < 2 || fullName.length > 80) {
      newErrors.fullName =
        "Name must be between 2 and 80 characters.";
    }

    // Email
    if (!email) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Contact Number
    if (!formData.contactNumber) {
      newErrors.contactNumber =
        "Please enter your contact number.";
    } else if (!/^[6-9]\d{9}$/.test(formData.contactNumber)) {
      newErrors.contactNumber =
        "Please enter a valid 10-digit Indian mobile number.";
    }

    // Emergency Contact Number
    if (!formData.emergencyContactNumber) {
      newErrors.emergencyContactNumber =
        "Please enter an emergency contact number.";
    } else if (
      !/^[6-9]\d{9}$/.test(formData.emergencyContactNumber)
    ) {
      newErrors.emergencyContactNumber =
        "Please enter a valid 10-digit Indian mobile number.";
    }

    // Home Address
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

    // Password
    if (!passwordValid) {
      newErrors.password =
        "Use at least 8 characters with uppercase, lowercase, number and special character.";
    }

    // Confirm Password
    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (!passwordsMatch) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    // ID Proof Type
    if (!formData.idProofType) {
      newErrors.idProofType =
        "Please select your ID proof type.";
    }

    // Front Image
    if (!formData.idProofFront) {
      newErrors.idProofFront =
        "Please upload the front side of your ID proof.";
    }

    // Back Image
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

      // Tenant's personal contact number
      payload.append(
        "contactNumber",
        formData.contactNumber
      );

      // Emergency contact number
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
  // STYLING
  // ============================================

  const inputClass = (field) =>
    `w-full rounded-xl border bg-[#101a30] px-4 py-3 text-white outline-none transition-all duration-300 ${
      errors[field]
        ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
        : "border-cyan-500/20 hover:border-cyan-400/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
    }`;

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-300";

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

  // ============================================
  // ID PROOF UPLOAD FIELD
  // ============================================

  const renderUploadField = (field, label) => (
    <div className="mb-5">
      <label className={labelClass} htmlFor={field}>
        {label} *
      </label>

      <div className="rounded-xl border border-dashed border-cyan-500/30 bg-[#101a30] p-4 transition hover:border-cyan-400/60">
        {previews[field] ? (
          <div className="space-y-3">
            <img
              src={previews[field]}
              alt={`${label} preview`}
              className="h-40 w-full rounded-lg object-contain"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-emerald-400">
                ✓ Image selected
              </span>

              <button
                type="button"
                onClick={() => removeFile(field)}
                className="text-xs font-semibold text-red-400 hover:text-red-300"
              >
                Remove image
              </button>
            </div>
          </div>
        ) : (
          <label
            htmlFor={field}
            className="flex cursor-pointer flex-col items-center justify-center py-5 text-center"
          >
            <span className="mb-3 text-3xl">📁</span>

            <span className="text-sm font-semibold text-cyan-300">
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
    <div className="relative min-h-screen overflow-hidden bg-[#070b18] px-4 py-8 text-white sm:px-6 sm:py-12">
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

        .tenant-fade-up {
          animation: fadeUp 0.55s ease-out both;
        }

        .neon-card {
          background: linear-gradient(145deg, #111b31, #0a1122);
          border: 1px solid rgba(34, 211, 238, 0.16);
          box-shadow: 0 0 40px rgba(0, 0, 0, 0.35);
        }

        .neon-button {
          background: linear-gradient(100deg, #0891b2, #2563eb 55%, #7c3aed);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.25);
        }

        .neon-button:hover:not(:disabled) {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.35);
        }
      `}</style>

      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-xl">
        {/* Back */}
        <div className="mb-7">
          <Link
            to="/get-started"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-400 transition hover:text-cyan-300"
          >
            ← Go back
          </Link>
        </div>

        {/* Header */}
        <div className="mb-9 text-center tenant-fade-up">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-purple-600/20 text-4xl">
            🏠
          </div>

          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Tenant{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Registration
            </span>
          </h1>

          <p className="mt-3 text-sm text-slate-400">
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
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-bold ${
                      active
                        ? "border-cyan-400/60 bg-gradient-to-br from-cyan-500 to-blue-600 text-white"
                        : "border-slate-700 bg-slate-800 text-slate-500"
                    }`}
                  >
                    {step > number ? "✓" : number}
                  </div>

                  <span
                    className={`text-xs font-semibold ${
                      active ? "text-cyan-300" : "text-slate-500"
                    }`}
                  >
                    {label}
                  </span>
                </div>

                {number !== 2 && (
                  <div
                    className={`mb-6 h-[2px] w-12 sm:w-20 ${
                      step > number ? "bg-cyan-400" : "bg-slate-700"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Main Card */}
        <div className="neon-card rounded-3xl p-5 sm:p-8">
          {/* STEP 1 */}
          {step === 1 && (
            <form onSubmit={verifyOwnerCode} className="tenant-fade-up">
              <div className="mb-7">
                <p className="mb-3 text-xs font-bold tracking-wider text-cyan-300">
                  STEP 01 / 02
                </p>

                <h2 className="text-xl font-bold">
                  Verify Your PG Owner
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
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

              <p className="mt-3 text-xs leading-5 text-slate-500">
                This verification code expires after five minutes.
                Ask your owner to generate a new code if it expires.
              </p>

              <button
                type="submit"
                disabled={loading || ownerCode.length !== 6}
                className="neon-button mt-8 w-full rounded-xl px-6 py-4 font-bold disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Verifying Owner..." : "Verify Owner →"}
              </button>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={handleRegister} className="tenant-fade-up">
              <div className="mb-7">
                <p className="mb-3 text-xs font-bold tracking-wider text-cyan-300">
                  STEP 02 / 02
                </p>

                <h2 className="text-xl font-bold">
                  Create Your Account
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Your PG owner has been verified. Complete your account
                  details and upload your identity proof.
                </p>
              </div>

              {/* Verified Owner */}
              <div className="mb-6 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                <p className="font-bold text-emerald-400">
                  ✓ Owner Verified
                </p>

                {verifiedOwner?.pgName && (
                  <p className="mt-2 text-sm text-slate-300">
                    PG: {verifiedOwner.pgName}
                  </p>
                )}

                {verifiedOwner?.fullName && (
                  <p className="mt-1 text-sm text-slate-400">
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

                <p className="mt-2 text-xs text-slate-500">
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

                <p className="mt-2 text-xs text-slate-500">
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
                  <p className="text-xs text-slate-500">
                    Enter your permanent residential address.
                  </p>

                  <p className="shrink-0 text-xs text-slate-500">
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

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {passwordRules.map((rule) => (
                    <p
                      key={rule.label}
                      className={`flex items-center gap-2 text-xs ${
                        rule.valid
                          ? "text-emerald-400"
                          : "text-slate-500"
                      }`}
                    >
                      <span>{rule.valid ? "✓" : "○"}</span>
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
                    className={`mt-2 text-xs ${
                      passwordsMatch
                        ? "text-emerald-400"
                        : "text-red-400"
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
              <div className="mb-7 border-t border-slate-700/60 pt-6">
                <h3 className="mb-2 text-lg font-bold">
                  Identity Verification
                </h3>

                <p className="mb-5 text-xs leading-5 text-slate-400">
                  Select one identity document and upload clear photos
                  of both its front and back sides.
                </p>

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
                    <option value="" className="bg-[#101a30]">
                      Select your ID proof
                    </option>

                    <option
                      value="Aadhaar Card"
                      className="bg-[#101a30]"
                    >
                      Aadhaar Card
                    </option>

                    <option
                      value="PAN Card"
                      className="bg-[#101a30]"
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

                <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3">
                  <p className="text-xs leading-5 text-amber-300">
                    Please upload clear, readable images. Your identity
                    documents contain sensitive personal information.
                    They should only be accessible to authorised users.
                  </p>
                </div>
              </div>

              <p className="mb-6 text-xs leading-5 text-slate-500">
                Your tenant account will be associated with the verified
                PG owner.
              </p>

              {/* Register */}
              <button
                type="submit"
                disabled={loading || !!successMessage}
                className="neon-button w-full rounded-xl px-6 py-4 font-bold disabled:cursor-not-allowed disabled:opacity-50"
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
                className="mt-6 w-full text-sm font-semibold text-slate-400 transition hover:text-cyan-300"
              >
                ← Back to Owner Verification
              </button>
            </form>
          )}

          {/* API Error */}
          {apiError && (
            <div
              className="mt-5 rounded-xl border border-red-400/25 bg-red-500/10 p-4 text-sm text-red-300"
              role="alert"
            >
              ! {apiError}
            </div>
          )}

          {/* Success */}
          {successMessage && (
            <div
              className="mt-5 rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm text-emerald-300"
              role="status"
            >
              ✓ {successMessage}
            </div>
          )}

          {/* Login Link */}
          <div className="mt-8 border-t border-slate-700/60 pt-6 text-center">
            <p className="text-sm text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-cyan-300 hover:text-white hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-slate-500">
          <span className="text-cyan-400">◆</span> Your information is
          securely used to manage your tenant account.
        </p>
      </div>
    </div>
  );
}

export default TenantRegister;
