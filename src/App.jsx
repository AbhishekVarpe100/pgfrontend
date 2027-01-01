import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Get_Started from "./Get_Started";
import OwnerRegister from "./OwnerRegister";
import TenantRegister from "./TenantRegister";
import Login from "./Login";

import Dashboard from "./OwnerComponents/Dashboard";
import TenantDashboard from "./TenenatComponents/TenantDashboard";

import ProtectedRoute from "./OwnerComponents/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        <Route path="/get-started" element={<Get_Started />} />

        <Route path="/register/owner" element={<OwnerRegister />} />

        <Route path="/register/tenant" element={<TenantRegister />} />

        <Route path="/login" element={<Login />} />

        {/* Protected Owner Routes */}
        <Route element={<ProtectedRoute allowedRole="owner" />}>
          <Route
            path="/owner/dashboard"
            element={<Dashboard />}
          />
        </Route>

        {/* Protected Tenant Routes */}
        <Route element={<ProtectedRoute allowedRole="tenant" />}>
          <Route
            path="/tenant/dashboard"
            element={<TenantDashboard />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;