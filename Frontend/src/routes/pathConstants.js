/**
 * Single source of truth for URL paths.
 * Use `ROUTE_PATHS` in links, guards, and `routeRegistry` — no duplicated strings.
 */
export const ROUTE_PATHS = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  VALIDATE_EMAIL: "/validate-email",
  TEST_SUCCESS: "/test-success",
  CATALOG: "/VehicleCatalogPage",
  /** React Router segment (param route) */
  VEHICLE_DETAIL_PATTERN: "/VehicleDetail/:id",
  BOOKINGS: "/bookings",
  INVOICES: "/invoices",
  SUPPORT: "/support",
  /** Authenticated account profile */
  PROFILE: "/profile",
  /** Build link: `/VehicleDetail/123` */
  VEHICLE_DETAIL: (id) => `/VehicleDetail/${id}`,
};
