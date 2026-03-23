import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import NavLinks from "./components/NavLinks";
import NavbarLogo from "./components/NavbarLogo";
import { PUBLIC_NAV_LINKS, ROUTE_PATHS } from "../../routes";

export default function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const itemClassName =
    "border-b-2 border-transparent px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFB] rounded";
  const activeClassName = "border-blue-600 text-blue-600 font-semibold";
  const mobileItemClassName =
    "w-full rounded-md px-2 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

  return (
    <nav aria-label="Main navigation" className="border-b border-slate-200 bg-[#FAFAFB]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center">
          <NavbarLogo />
        </div>

        <div className="hidden items-center justify-center md:flex">
          <NavLinks
            links={PUBLIC_NAV_LINKS}
            containerClassName="flex items-center gap-12"
            itemClassName={itemClassName}
            activeClassName={activeClassName}
          />
        </div>

        <div className="hidden items-center justify-end gap-3 md:flex">
          <Link
            to={ROUTE_PATHS.REGISTER}
            className="inline-flex h-10 items-center rounded-md bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFB]"
          >
            Register
          </Link>
          <Link
            to={ROUTE_PATHS.LOGIN}
            className="inline-flex h-10 items-center rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFB]"
          >
            Sign In
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:hidden"
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-slate-200 px-4 pb-4 md:hidden">
          <NavLinks
            links={PUBLIC_NAV_LINKS}
            containerClassName="mt-3 flex flex-col gap-1"
            itemClassName={mobileItemClassName}
            activeClassName="bg-blue-50 text-blue-700 font-semibold"
            onLinkClick={() => setMenuOpen(false)}
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              to={ROUTE_PATHS.REGISTER}
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-10 items-center rounded-md bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Register
            </Link>
            <Link
              to={ROUTE_PATHS.LOGIN}
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-10 items-center rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Sign In
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}

