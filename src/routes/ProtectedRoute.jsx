import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ children, validate, redirect = "/" }) {
  const registration = useSelector((state) => state.registration);

  if (!validate(registration)) {
    return <Navigate to={redirect} replace />;
  }

  return children;
}
