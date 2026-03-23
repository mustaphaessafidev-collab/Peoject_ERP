import { useMemo, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LogOut, Settings, User, UserCircle } from "lucide-react";
import profileImg from "../../img.jpg";
import { ROUTE_PATHS } from "../../../routes/pathConstants";

export default function ProfileButton({
  variant = "private",
  to,
  ariaLabel = "Profile",
  userName,
  userEmail = "user@driveerp.com",
  /** If `null` or `""`, show initials. If omitted (`undefined`), private variant keeps default placeholder image. */
  avatarUrl,
  onSettingsClick,
  onLogoutClick,
  onClick,
  forceCloseSignal = 0,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDocMouseDown = (e) => {
      if (!rootRef.current) return;
      if (rootRef.current.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [forceCloseSignal]);

  const initials = useMemo(() => {
    const parts = String(userName || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const a = parts[0]?.[0] || "";
    const b = parts[1]?.[0] || "";
    return (a + b).toUpperCase() || "U";
  }, [userName]);

  if (variant === "public") {
    if (to) {
      return (
        <Link
          to={to}
          aria-label={ariaLabel}
          onClick={onClick}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <User size={18} aria-hidden="true" />
        </Link>
      );
    }

    return (
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={onClick}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        <User size={18} aria-hidden="true" />
      </button>
    );
  }

  const resolvedAvatar =
    avatarUrl === undefined ? profileImg : avatarUrl || null;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          if (onClick) onClick();
          setOpen((v) => !v);
        }}
        className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#EED9C4] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        {resolvedAvatar ? (
          <img
            src={resolvedAvatar}
            alt={userName ? `Avatar for ${userName}` : "User avatar"}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-sm font-semibold text-slate-700">
            {initials}
          </span>
        )}
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Profile menu"
          className="absolute right-0 z-20 mt-2 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
        >
          <div className="border-b border-slate-100 px-4 py-3">
            <div className="text-sm font-semibold text-slate-900">{userName || "DriveERP User"}</div>
            <div className="mt-1 text-xs text-slate-500">{userEmail}</div>
          </div>

          <Link
            to={ROUTE_PATHS.PROFILE}
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <UserCircle size={16} aria-hidden="true" />
            <span>My profile</span>
          </Link>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              if (onSettingsClick) onSettingsClick();
              else window.alert("Settings clicked. Connect this to your settings page.");
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Settings size={16} aria-hidden="true" />
            <span>Settings</span>
          </button>

          <div className="border-t border-slate-100 p-3">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                if (onLogoutClick) onLogoutClick();
                else window.alert("Logout clicked. Connect this to your logout flow.");
              }}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-red-50 text-sm font-semibold text-red-600 hover:bg-red-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <LogOut size={16} aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

