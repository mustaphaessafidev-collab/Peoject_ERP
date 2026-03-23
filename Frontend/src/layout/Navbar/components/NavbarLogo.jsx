import { Link } from "react-router-dom";
import { CarFront } from "lucide-react";
import { ROUTE_PATHS } from "../../../routes";

export default function NavbarLogo({ to = ROUTE_PATHS.CATALOG }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      aria-label="DriveERP — Catalog home"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
        <CarFront className="h-5 w-5" aria-hidden="true" />
      </div>
      <span className="text-lg font-bold text-slate-800">DriveERP</span>
    </Link>
  );
}

