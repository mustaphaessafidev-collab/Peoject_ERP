import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, Menu, X } from "lucide-react";
import NavLinks from "./components/NavLinks";
import NavbarLogo from "./components/NavbarLogo";
import NotificationButton from "./components/NotificationButton";
import ProfileButton from "./components/ProfileButton";
import fakeNotifications from "../../fake-data/notifications.json";
import { PRIVATE_NAV_LINKS } from "../../routes";
import { ROUTE_PATHS } from "../../routes/router";
import { useAuth } from "../../context/AuthContext";

export default function PrivateNavbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const displayName =
    user?.nom_complet || user?.name || user?.email || "User";
  const userEmail = user?.email || "";

  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileCloseSignal, setProfileCloseSignal] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const notificationRef = useRef(null);
  const itemClassName =
    "border-b-2 border-transparent px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFB] rounded";
  const activeClassName = "border-blue-600 text-blue-600 font-semibold";
  const mobileItemClassName =
    "w-full rounded-md px-2 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

  useEffect(() => {
    // Simulates API load flow so replacing JSON with real API later is simple.
    setNotifications(fakeNotifications);
  }, []);

  useEffect(() => {
    if (!notificationOpen) return;
    const onDocMouseDown = (e) => {
      if (!notificationRef.current) return;
      if (notificationRef.current.contains(e.target)) return;
      setNotificationOpen(false);
    };
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, [notificationOpen]);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.isRead).length,
    [notifications],
  );

  const getTypeStyle = (type) => {
    if (type === "success") {
      return {
        row: "bg-emerald-50/50",
        iconWrap: "bg-emerald-100 text-emerald-700",
        icon: <CheckCircle2 size={14} aria-hidden="true" />,
      };
    }
    if (type === "warning") {
      return {
        row: "bg-amber-50/50",
        iconWrap: "bg-amber-100 text-amber-700",
        icon: <AlertTriangle size={14} aria-hidden="true" />,
      };
    }
    if (type === "error") {
      return {
        row: "bg-red-50/50",
        iconWrap: "bg-red-100 text-red-700",
        icon: <AlertCircle size={14} aria-hidden="true" />,
      };
    }
    return {
      row: "bg-blue-50/50",
      iconWrap: "bg-blue-100 text-blue-700",
      icon: <Info size={14} aria-hidden="true" />,
    };
  };

  const handleNotificationClick = () => {
    setProfileCloseSignal((v) => v + 1);
    setNotificationOpen((v) => !v);
  };

  const handleNotificationItemClick = (notification) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notification.id ? { ...item, isRead: true } : item,
      ),
    );
    setNotificationOpen(false);
    window.alert(`Open notification: ${notification.title}`);
  };

  const handleProfileCircleClick = () => {
    setNotificationOpen(false);
  };

  const handleSettingsClick = () => {
    window.alert("Settings clicked. Connect this to your settings page.");
  };

  const handleLogoutClick = () => {
    logout();
    navigate(ROUTE_PATHS.LOGIN, { replace: true });
  };

  return (
    <nav aria-label="Main navigation" className="border-b border-slate-200 bg-[#FAFAFB]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center">
          <NavbarLogo />
        </div>

        <div className="hidden items-center justify-start md:flex">
          <NavLinks
            links={PRIVATE_NAV_LINKS}
            containerClassName="flex items-center gap-12"
            itemClassName={itemClassName}
            activeClassName={activeClassName}
            onLinkClick={() => setMenuOpen(false)}
          />
        </div>

        <div className="hidden items-center justify-end gap-4 md:flex">
          <div className="hidden h-9 border-l border-slate-200 lg:block" aria-hidden="true" />

          <div className="flex items-center gap-4" ref={notificationRef}>
            <div className="relative">
              <NotificationButton
                hasUnread={unreadCount > 0}
                onClick={handleNotificationClick}
              />
              {notificationOpen ? (
                <div className="absolute right-0 z-20 mt-2 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Notifications
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      {unreadCount} unread
                    </span>
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notification) => {
                      const style = getTypeStyle(notification.type);
                      return (
                        <button
                          key={notification.id}
                          type="button"
                          onClick={() => handleNotificationItemClick(notification)}
                          className={`w-full border-b border-slate-100 px-4 py-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${style.row}`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full ${style.iconWrap}`}
                            >
                              {style.icon}
                            </span>
                            <div className="min-w-0">
                              <p
                                className={`text-sm ${
                                  notification.isRead
                                    ? "font-medium text-slate-600"
                                    : "font-semibold text-slate-900"
                                }`}
                              >
                                {notification.title}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">{notification.time}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            <ProfileButton
              variant="private"
              ariaLabel="Account"
              userName={displayName}
              userEmail={userEmail}
              avatarUrl={user?.photo_url ?? user?.avatar_url ?? null}
              onClick={handleProfileCircleClick}
              onSettingsClick={handleSettingsClick}
              onLogoutClick={handleLogoutClick}
              forceCloseSignal={profileCloseSignal}
            />
          </div>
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
            links={PRIVATE_NAV_LINKS}
            containerClassName="mt-3 flex flex-col gap-1"
            itemClassName={mobileItemClassName}
            activeClassName="bg-blue-50 text-blue-700 font-semibold"
            onLinkClick={() => setMenuOpen(false)}
          />
          <div className="mt-4 flex items-center gap-3">
            <NotificationButton
              hasUnread={unreadCount > 0}
              onClick={handleNotificationClick}
            />
            <ProfileButton
              variant="private"
              ariaLabel="Account"
              userName={displayName}
              userEmail={userEmail}
              avatarUrl={user?.photo_url ?? user?.avatar_url ?? null}
              onClick={handleProfileCircleClick}
              onSettingsClick={handleSettingsClick}
              onLogoutClick={handleLogoutClick}
              forceCloseSignal={profileCloseSignal}
            />
          </div>
          {notificationOpen ? (
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
                <span className="text-xs font-medium text-slate-500">
                  {unreadCount} unread
                </span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => {
                  const style = getTypeStyle(notification.type);
                  return (
                    <button
                      key={notification.id}
                      type="button"
                      onClick={() => handleNotificationItemClick(notification)}
                      className={`w-full border-b border-slate-100 px-4 py-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${style.row}`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full ${style.iconWrap}`}
                        >
                          {style.icon}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-sm ${
                              notification.isRead
                                ? "font-medium text-slate-600"
                                : "font-semibold text-slate-900"
                            }`}
                          >
                            {notification.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">{notification.time}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </nav>
  );
}

