import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:3000";

function ProtectedRoute({ allowedRole }) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const verifyUser = async () => {
      try {
        const profileEndpoint =
          allowedRole === "owner"
            ? `${API_URL}/api/auth/profile`
            : `${API_URL}/api/tenant/profile`;

        const response = await axios.get(profileEndpoint, {
          withCredentials: true,
          timeout: 15000,
        });

        const profile =
          allowedRole === "owner"
            ? response.data?.owner
            : response.data?.tenant;

        if (
          response.data?.success &&
          profile &&
          profile.role === allowedRole
        ) {
          if (isMounted) {
            setIsAuthenticated(true);
          }
        } else {
          throw new Error("Profile response or account role is invalid.");
        }
      } catch (error) {
        console.error(
          `${allowedRole} authentication error:`,
          error.response?.data || error.message
        );

        if (isMounted) {
          setIsAuthenticated(false);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    verifyUser();

    return () => {
      isMounted = false;
    };
  }, [allowedRole]);

  if (loading) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4FAFF] px-5">

        {/* Background atmosphere */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-200/40 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-[450px] w-[450px] rounded-full bg-sky-200/50 blur-[110px]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100/40 blur-[90px]" />

        {/* Loading card */}
        <div className="relative w-full max-w-sm rounded-[28px] border border-white/80 bg-white/80 p-9 text-center shadow-[0_20px_70px_rgba(37,99,235,0.10)] backdrop-blur-2xl">

          {/* Security icon */}
          <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-[26px] border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-100 shadow-inner">

            <div className="absolute inset-0 animate-pulse rounded-[26px] bg-blue-200/20" />

            <svg
              className="relative h-9 w-9 text-blue-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>

            {/* Spinner ring */}
            <div className="absolute -inset-2 animate-spin rounded-[30px] border-2 border-transparent border-t-blue-400/70" />
          </div>

          {/* Heading */}
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
            Securing Your Account
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Please wait while we securely verify your account credentials.
          </p>

          {/* Progress indicator */}
          <div className="mx-auto mt-8 flex max-w-[190px] items-center justify-center gap-2">
            <span className="h-1.5 w-8 animate-pulse rounded-full bg-blue-600" />
            <span className="h-1.5 w-5 animate-pulse rounded-full bg-sky-400 [animation-delay:150ms]" />
            <span className="h-1.5 w-3 animate-pulse rounded-full bg-cyan-300 [animation-delay:300ms]" />
          </div>

          {/* Status */}
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
              Verifying {allowedRole} access
            </span>
          </div>

          <p className="mt-6 text-[11px] font-medium tracking-wide text-slate-400">
            ENCRYPTED SESSION · SECURE ACCESS
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;