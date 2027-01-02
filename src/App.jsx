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
import ContactUs from "./ContactUs";
import AddProperties from "./OwnerComponents/AddProperties";
import RoomsBeds from "./OwnerComponents/RoomsBeds";
import AllProperties from "./OwnerComponents/AllProperties";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        <Route path="/get-started" element={<Get_Started />} />

        <Route path="/register/owner" element={<OwnerRegister />} />

        <Route path="/register/tenant" element={<TenantRegister />} />

        <Route path="/contact-us" element={<ContactUs></ContactUs>}></Route>

        <Route path="/login" element={<Login />} />

        {/* Protected Owner Routes */}
        <Route element={<ProtectedRoute allowedRole="owner" />}>
          <Route path="/owner/*" element={<Dashboard />}>
            <Route path="properties/add" element={<AddProperties />} />
            <Route path="properties/rooms" element={<RoomsBeds />} />   
            <Route path="properties/allproperties" element={<AllProperties />} /> 
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRole="tenant" />}>
          <Route path="/tenant/*" element={<TenantDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
