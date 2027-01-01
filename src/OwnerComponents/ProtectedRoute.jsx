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
      <div className="flex min-h-screen items-center justify-center bg-[#050816]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-cyan-400/20 border-t-cyan-400" />

          <p className="mt-5 text-sm font-semibold tracking-wider text-cyan-300">
            VERIFYING ACCOUNT...
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Securing your access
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