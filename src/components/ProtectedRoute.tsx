import { Navigate } from "react-router-dom";
import { auth } from "@/lib/auth";

export default function ProtectedRoute({ children }: any) {
  if (!auth.isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
