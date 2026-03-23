import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROUTE_PATHS } from "../../routes/pathConstants";

/**
 * `/` — send guests to register, logged-in users to catalog.
 */
export default function RootRedirect() {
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

  return <Navigate to={ROUTE_PATHS.REGISTER} replace />;
}
