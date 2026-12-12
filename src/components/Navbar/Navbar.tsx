import { useContext, useEffect, useRef, useState } from "react";
import {
  LuBookmark,
  LuBell,
  LuHouse,
  LuLogIn,
  LuLogOut,
  LuMenu,
  LuUser,
  LuUserPlus,
  LuX,
} from "react-icons/lu";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/routeLogo.png";
import { UserContext } from "../../context/userContext";
import {
  removeTokenStorage,
  removeUserProfileStorage,
} from "../../utils/storage";
import { getStoredUserProfile } from "../../utils/user";
import Avatar from "../shared/Avatar";

const navigationItems = [
  { to: "/", label: "Home", icon: LuHouse, end: true },
  {
    to: "/followSuggestions",
    label: "Suggestions",
    icon: LuUserPlus,
    end: false,
  },
  { to: "/notifications", label: "Notifications", icon: LuBell, end: false },
  { to: "/bookmarks", label: "Saved posts", icon: LuBookmark, end: false },
  { to: "/profile", label: "Profile", icon: LuUser, end: false },
];

export default function Navbar() {
  const context = useContext(UserContext);
  const token = context?.token ?? null;
  const setToken = context?.setToken;
  const setUserProfile = context?.setUserProfile;
  const user = context?.userProfile ?? getStoredUserProfile();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileHeaderRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuOpen &&
        mobileHeaderRef.current &&
        !mobileHeaderRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    removeTokenStorage();
    removeUserProfileStorage();
    setToken?.(null);
    setUserProfile?.(null);
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
      isActive
        ? "bg-[#EAF0FF] font-semibold text-[#032881]"
        : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[10px] font-medium transition-colors ${
      isActive ? "text-[#032881]" : "text-slate-500"
    }`;

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-60 flex-col border-r border-[#E5EAF2] bg-white px-5 py-6 lg:flex">
        <Link
          to="/"
          aria-label="Route home"
          className="mb-9 inline-flex items-center"
        >
          <img src={logo} alt="Route" className="h-10 w-auto object-contain" />
        </Link>

        {token ? (
          <>
            <nav aria-label="Main navigation" className="space-y-1">
              {navigationItems.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={desktopLinkClass}
                >
                  <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto border-t border-[#E5EAF2] pt-4">
              <Link
                to="/profile"
                className="mb-3 flex min-w-0 items-center gap-3 rounded-lg px-2 py-2 hover:bg-slate-50"
              >
                <Avatar
                  src={user?.photo}
                  name={user?.name}
                  sizeClass="h-9 w-9"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-[#172033]">
                    {user?.name || "Route Member"}
                  </span>
                  <span className="block truncate text-xs text-[#64748B]">
                    {user?.username ? `@${user.username}` : "View profile"}
                  </span>
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-600"
              >
                <LuLogOut aria-hidden="true" className="h-[18px] w-[18px]" />
                Sign out
              </button>
            </div>
          </>
        ) : (
          <nav aria-label="Authentication navigation" className="space-y-1">
            <NavLink to="/login" className={desktopLinkClass}>
              <LuLogIn aria-hidden="true" className="h-[18px] w-[18px]" />
              Sign in
            </NavLink>
            <NavLink to="/signup" className={desktopLinkClass}>
              <LuUserPlus aria-hidden="true" className="h-[18px] w-[18px]" />
              Create account
            </NavLink>
          </nav>
        )}
      </aside>

      <aside className="fixed inset-y-0 left-0 z-50 hidden w-20 flex-col items-center border-r border-[#E5EAF2] bg-white py-6 md:flex lg:hidden">
        <Link to="/" aria-label="Route home" className="mb-9 inline-flex">
          <img src={logo} alt="Route" className="h-9 w-9 object-contain" />
        </Link>
        {token ? (
          <>
            <nav aria-label="Main navigation" className="flex flex-col gap-2">
              {navigationItems.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  title={label}
                  aria-label={label}
                  className={({ isActive }) =>
                    `flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? "bg-[#EAF0FF] text-[#032881]"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </NavLink>
              ))}
            </nav>
            <div className="mt-auto flex flex-col items-center gap-3 border-t border-[#E5EAF2] pt-4">
              <Link to="/profile" aria-label="Open profile" className="rounded-full">
                <Avatar
                  src={user?.photo}
                  name={user?.name}
                  sizeClass="h-9 w-9"
                />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                title="Sign out"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
              >
                <LuLogOut aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </>
        ) : (
          <nav aria-label="Authentication navigation" className="flex flex-col gap-2">
            <NavLink
              to="/login"
              title="Sign in"
              aria-label="Sign in"
              className={({ isActive }) =>
                `flex h-11 w-11 items-center justify-center rounded-lg ${
                  isActive
                    ? "bg-[#EAF0FF] text-[#032881]"
                    : "text-slate-500 hover:bg-slate-50"
                }`
              }
            >
              <LuLogIn aria-hidden="true" className="h-5 w-5" />
            </NavLink>
            <NavLink
              to="/signup"
              title="Create account"
              aria-label="Create account"
              className={({ isActive }) =>
                `flex h-11 w-11 items-center justify-center rounded-lg ${
                  isActive
                    ? "bg-[#EAF0FF] text-[#032881]"
                    : "text-slate-500 hover:bg-slate-50"
                }`
              }
            >
              <LuUserPlus aria-hidden="true" className="h-5 w-5" />
            </NavLink>
          </nav>
        )}
      </aside>

      <header
        ref={mobileHeaderRef}
        className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-[#E5EAF2] bg-white px-4 lg:hidden"
      >
        <Link to="/" aria-label="Route home" className="inline-flex items-center">
          <img src={logo} alt="Route" className="h-9 w-auto object-contain" />
        </Link>
        {token ? (
          <div className="flex items-center gap-2">
            <Link
              to="/profile"
              aria-label="Open profile"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#032881]"
            >
              <Avatar
                src={user?.photo}
                name={user?.name}
                sizeClass="h-9 w-9"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close account menu" : "Open account menu"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAF2] text-slate-600 hover:bg-slate-50"
            >
              {mobileMenuOpen ? (
                <LuX className="h-4 w-4" />
              ) : (
                <LuMenu className="h-4 w-4" />
              )}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="rounded-lg bg-[#032881] px-3 py-2 text-sm font-semibold text-white hover:bg-[#062F96]"
            >
              Join
            </Link>
          </div>
        )}

        {token && mobileMenuOpen && (
          <div className="absolute right-4 top-[calc(100%+8px)] w-60 rounded-xl border border-[#E5EAF2] bg-white p-2 shadow-lg">
            <div className="mb-1 border-b border-[#E5EAF2] px-3 py-2">
              <p className="truncate text-sm font-semibold text-[#172033]">
                {user?.name || "Route Member"}
              </p>
              <p className="truncate text-xs text-[#64748B]">
                {user?.username ? `@${user.username}` : "Your account"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600"
            >
              <LuLogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        )}
      </header>

      {token && (
        <nav
          aria-label="Main navigation"
          className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-around border-t border-[#E5EAF2] bg-white px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          {navigationItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileMenuOpen(false)}
              className={mobileLinkClass}
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
              <span>{label === "Saved posts" ? "Saved" : label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </>
  );
}
