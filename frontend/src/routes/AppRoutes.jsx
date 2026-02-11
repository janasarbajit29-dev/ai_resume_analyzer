import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import Home from "../pages/Home";
import UploadBox from "../pages/UploadBox";
import CareerAssistant from "../pages/CareerAssistant";
import AnalysisResult from "../pages/AnalysisResult";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <UploadBox />
              <AnalysisResult />
              
            </>
          }
        />
        <Route path="/career" element={<CareerAssistant />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default AppRoutes;
