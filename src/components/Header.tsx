import {
  IconLogout,
  IconMenu2,
  IconMoon,
  IconSearch,
  IconSun,
  IconUser,
  IconX,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";
import CommandSearchModal from "./CommandSearchModal";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/internships", label: "Internships" },
  { to: "/jobs", label: "Jobs" },
  { to: "/courses", label: "Courses" },
  { to: "/big-courses", label: "Placement Tracks" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logoutSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1100) setMobileOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onEsc);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onEsc);
    };
  }, []);

  function handleLogout() {
    logoutSession();
    showToast("Logged out successfully", "success");
    setMobileOpen(false);
    navigate("/login");
  }

  return (
    <>
      <header className="ns-header">
        <div className="ns-container ns-header-inner">
          <div className="ns-header-left">
            <Link to="/" className="ns-brand" aria-label="Internships Home">
              <span className="ns-brand-dot" aria-hidden="true">I</span>
              <span>Internships</span>
            </Link>

            <nav className="ns-nav ns-hdr-desktop" aria-label="Primary navigation">
              {NAV_ITEMS.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `ns-nav-link${isActive ? " active" : ""}`
                  }>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="ns-header-actions">
            <button
              type="button"
              className="ns-search-trigger ns-hdr-desktop"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search">
              <IconSearch size={15} />
              <span>Search...</span>
              <kbd>⌘K</kbd>
            </button>

            <button
              type="button"
              className="ns-icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
              {theme === "light" ? <IconMoon size={18} /> : <IconSun size={18} />}
            </button>

            <div className="ns-hdr-desktop ns-header-auth">
              {isAuthenticated ? (
                <>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "5px 10px",
                      borderRadius: 8,
                      border: "1px solid var(--ns-border)",
                      background: "var(--ns-surface-subtle)",
                      fontSize: 13,
                    }}>
                    <IconUser size={15} style={{ color: "var(--ns-primary)" }} />
                    <span style={{ fontWeight: 600 }}>{user?.username}</span>
                  </div>
                  <button
                    type="button"
                    className="ns-icon-btn"
                    onClick={handleLogout}
                    aria-label="Log out"
                    title="Log out">
                    <IconLogout size={17} />
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="ns-btn ns-btn-ghost">
                    Log in
                  </Link>
                  <Link to="/register" className="ns-btn ns-btn-primary">
                    Register
                  </Link>
                </>
              )}
            </div>

            <button
              type="button"
              className="ns-icon-btn ns-hdr-mobile"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}>
              {mobileOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
            </button>
          </div>
        </div>

      {mobileOpen && (
        <div className="ns-mobile-menu ns-hdr-mobile-block">
          <div className="ns-container ns-mobile-menu-inner">
            <button
              type="button"
              className="ns-btn ns-btn-ghost"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              style={{ justifyContent: "flex-start" }}>
              <IconSearch size={16} /> Search internships, jobs &amp; courses
            </button>
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `ns-nav-link${isActive ? " active" : ""}`
                }>
                {item.label}
              </NavLink>
            ))}
            <div style={{ borderTop: "1px solid var(--ns-border)", paddingTop: 12, marginTop: 4, display: "flex", gap: 10 }}>
              {isAuthenticated ? (
                <button type="button" className="ns-btn ns-btn-ghost" onClick={handleLogout} style={{ width: "100%" }}>
                  <IconLogout size={16} /> Log out ({user?.username})
                </button>
              ) : (
                <>
                  <Link to="/login" className="ns-btn ns-btn-ghost" onClick={() => setMobileOpen(false)} style={{ flex: 1 }}>
                    Log in
                  </Link>
                  <Link to="/register" className="ns-btn ns-btn-primary" onClick={() => setMobileOpen(false)} style={{ flex: 1 }}>
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
      </header>

      <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}