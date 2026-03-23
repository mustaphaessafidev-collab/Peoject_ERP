import React, { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ValidateEmailPage from "../pages/ValidateEmailPage";
import TestLoggedPage from "../pages/TestLoggedPage";
import NotFoundPage from "../pages/NotFoundPage";
import GuestOnlyRoute from "../components/auth/GuestOnlyRoute";
import RequireAuth from "../components/auth/RequireAuth";
import RootRedirect from "../components/auth/RootRedirect";
import { ROUTE_PATHS } from "./pathConstants";

const VehicleCatalogPage = lazy(() => import("../pages/VehicleCatalogPage"));
const VehicleDetails = lazy(() => import("../pages/VehicleDetailsPage"));
const ComingSoonPage = lazy(() => import("../pages/ComingSoonPage"));

function PageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center bg-slate-50 text-slate-600">
      Loading…
    </div>
  );
}

function withSuspense(node) {
  return <Suspense fallback={<PageFallback />}>{node}</Suspense>;
}

/**
 * SINGLE PLACE to add a screen + (optional) navbar entries.
 * Paths come from `./pathConstants` — add new routes there first, then reference `ROUTE_PATHS.*` below.
 */
export const routeDefinitions = [
  {
    id: "LOGIN",
    path: ROUTE_PATHS.LOGIN,
    element: (
      <GuestOnlyRoute>
        <LoginPage />
      </GuestOnlyRoute>
    ),
  },
  {
    id: "REGISTER",
    path: ROUTE_PATHS.REGISTER,
    element: (
      <GuestOnlyRoute>
        <RegisterPage />
      </GuestOnlyRoute>
    ),
  },
  {
    id: "VALIDATE_EMAIL",
    path: ROUTE_PATHS.VALIDATE_EMAIL,
    element: (
      <GuestOnlyRoute>
        <ValidateEmailPage />
      </GuestOnlyRoute>
    ),
  },
  { id: "TEST_SUCCESS", path: ROUTE_PATHS.TEST_SUCCESS, element: <TestLoggedPage /> },

  {
    id: "CATALOG",
    path: ROUTE_PATHS.CATALOG,
    element: withSuspense(<VehicleCatalogPage />),
    nav: { public: "Catalog", private: "Catalog" },
  },
  {
    id: "VEHICLE_DETAIL",
    path: ROUTE_PATHS.VEHICLE_DETAIL_PATTERN,
    element: withSuspense(<VehicleDetails />),
  },
  {
    id: "BOOKINGS",
    path: ROUTE_PATHS.BOOKINGS,
    element: withSuspense(<ComingSoonPage title="My Bookings" />),
    nav: { public: "My Bookings", private: "Bookings" },
  },
  {
    id: "INVOICES",
    path: ROUTE_PATHS.INVOICES,
    element: withSuspense(<ComingSoonPage title="Invoices" />),
    nav: { private: "Invoices" },
  },
  {
    id: "SUPPORT",
    path: ROUTE_PATHS.SUPPORT,
    element: withSuspense(<ComingSoonPage title="Support" />),
    nav: { public: "Support" },
  },
  {
    id: "PROFILE",
    path: ROUTE_PATHS.PROFILE,
    element: withSuspense(
      <RequireAuth>
        <ComingSoonPage title="My profile" />
      </RequireAuth>,
    ),
  },
];

/** Strip metadata → plain objects for `createBrowserRouter`. */
export const routeObjects = routeDefinitions.map(({ path, element }) => ({
  path,
  element,
}));

/** Re-export paths for `<Link to={ROUTE_PATHS.LOGIN}>` etc. */
export { ROUTE_PATHS } from "./pathConstants";

/** Derived from `routeDefinitions` — do not edit by hand. */
export const PUBLIC_NAV_LINKS = routeDefinitions
  .filter((r) => r.nav?.public)
  .map((r) => ({ label: r.nav.public, to: r.path }));

/** Derived from `routeDefinitions` — do not edit by hand. */
export const PRIVATE_NAV_LINKS = routeDefinitions
  .filter((r) => r.nav?.private)
  .map((r) => ({ label: r.nav.private, to: r.path }));

export const rootRedirectRoute = {
  path: ROUTE_PATHS.HOME,
  element: <RootRedirect />,
};

/**
 * Data router: all routes + home redirect + catch-all 404 (order matters — `*` last).
 */
export const appRouter = createBrowserRouter([
  ...routeObjects,
  rootRedirectRoute,
  { path: "*", element: <NotFoundPage /> },
]);
