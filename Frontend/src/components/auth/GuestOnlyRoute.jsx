import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROUTE_PATHS } from "../../routes/pathConstants";

/**
 * Use for /login, /register, /validate-email — logged-in users are sent to the app.
 */
export default function GuestOnlyRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-600">
        Loading…
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.CATALOG} replace />;
  }

  return children;
}
