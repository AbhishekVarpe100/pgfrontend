import React from "react";

import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./Home";
import Get_Started from "./Get_Started";
import OwnerRegister from "./OwnerRegister";
import TenantRegister from "./TenantRegister";
import Login from "./Login";

function App(){
  return(
    <>
    <BrowserRouter>
    <Routes>
  <Route path="/" element={<Home />} />

  <Route path="/get-started" element={<Get_Started />} />

  <Route path="/register/owner" element={<OwnerRegister />} />
    <Route path="/register/tenant" element={<TenantRegister />} />
    <Route path="/login" element={<Login></Login>}></Route>
</Routes>
    </BrowserRouter>
    </>
  )
}


export default App;