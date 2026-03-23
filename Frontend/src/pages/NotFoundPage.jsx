import { Link, useLocation } from "react-router-dom";
import { ROUTE_PATHS } from "../routes/router";

/** Catch-all route — see `routeRegistry` for real paths. */
export default function NotFoundPage() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <p className="text-sm font-medium text-slate-500">404 — Page not found</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">This URL doesn’t exist</h1>
      <p className="mt-3 max-w-md text-center text-slate-600">
        Nothing is registered for{" "}
        <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm text-slate-800">
          {location.pathname}
        </code>
      </p>
     
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to={ROUTE_PATHS.CATALOG}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go to catalog
        </Link>
        <Link
          to={ROUTE_PATHS.LOGIN}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}
