import { Routes, Route } from "react-router-dom";

import CompanyVerification from "../pages/CompanyVerification";
import UserDetails from "../pages/UserDetails";
import OtpVerification from "../pages/OtpVerification";
import LoginCredentials from "../pages/LoginCredentials";
import WellnessInterests from "../pages/WellnessInterests";
import WellbeingPillars from "../pages/WellbeingPillars";
import LoaderScreen from "../pages/LoaderScreen";
import Welcome from "../pages/Welcome";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CompanyVerification />} />

      <Route
        path="/user"
        element={
          <ProtectedRoute validate={(state) => state.company.id}>
            <UserDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/otp"
        element={
          <ProtectedRoute validate={(state) => state.company.id && state.user.email}>
            <OtpVerification />
          </ProtectedRoute>
        }
      />

      <Route
        path="/credentials"
        element={
          <ProtectedRoute validate={(state) => state.otp.verified}>
            <LoginCredentials />
          </ProtectedRoute>
        }
      />

      <Route
        path="/interests"
        element={
          <ProtectedRoute validate={(state) => !!state.profile.password}>
            <WellnessInterests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/pillars"
        element={
          <ProtectedRoute validate={(state) => state.interests.length > 0}>
            <WellbeingPillars />
          </ProtectedRoute>
        }
      />

      <Route path="/loading" element={<LoaderScreen />} />

      <Route path="/welcome" element={<Welcome />} />
    </Routes>
  );
}
