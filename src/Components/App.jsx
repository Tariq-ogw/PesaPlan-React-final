import { useState, useEffect } from "react";
import { Routes, Route, Link, NavLink, Navigate } from "react-router-dom";
import api from "../api";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Transactions from "./Transactions";
import Categories from "./Categories";
import Budgets from "./Budgets";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    async function checkLogin() {
      try {
        const res = await api.get("/me");
        setUser(res.data.user);
      } catch (err) {
        setUser(null);
      }
      setLoading(false);
    }

    checkLogin();
  }, []);

  async function handleLogout() {
    setMenuOpen(false);
    try {
      await api.post("/logout");
    } catch (err) {
      console.log(err);
    }
    setUser(null);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  if (loading) {
    return (
      <div className="app-shell d-flex align-items-center justify-content-center">
        <p className="text-muted mb-0">Loading...</p>
      </div>
    );
  }

  return (
    <div className={user ? "app-shell" : ""}>
      {user && (
        <>
          <nav className="navbar pesa-navbar mb-4">
            <div className="container d-flex align-items-center justify-content-between">
              <Link to="/dashboard" className="navbar-brand" onClick={closeMenu}>
                <span className="brand-mark"></span>
                <span>PesaPlan</span>
              </Link>

              {/* Desktop navigation (tablet/laptop/desktop) */}
              <div className="d-none d-md-flex align-items-center gap-2">
                <NavLink to="/dashboard" className="nav-link">
                  Dashboard
                </NavLink>
                <NavLink to="/transactions" className="nav-link">
                  Transactions
                </NavLink>
                <NavLink to="/categories" className="nav-link">
                  Categories
                </NavLink>
                <NavLink to="/budgets" className="nav-link">
                  Budgets
                </NavLink>
                <span className="user-greeting ms-2 me-1">Hi, {user.name}</span>
                <button
                  className="btn btn-sm btn-pesa-outline"
                  onClick={handleLogout}
                >
                  Log out
                </button>
              </div>

              {/* Mobile / small-window hamburger button */}
              <button
                type="button"
                className="btn hamburger-btn d-md-none"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </nav>

          {/* Dark backdrop behind the mobile navigation drawer */}
          {menuOpen && (
            <div className="drawer-backdrop d-md-none" onClick={closeMenu}></div>
          )}

          {/* Slide-out navigation drawer for mobile / small windows */}
          <aside className={menuOpen ? "nav-drawer open d-md-none" : "nav-drawer d-md-none"}>
            <div className="d-flex align-items-center justify-content-between mb-4">
              <div className="d-flex align-items-center gap-2 text-white fw-bold">
                <span className="brand-mark"></span>
                <span>PesaPlan</span>
              </div>
              <button
                type="button"
                className="btn drawer-close-btn"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                &times;
              </button>
            </div>

            <p className="drawer-greeting mb-3">Hi, {user.name}</p>

            <nav className="d-flex flex-column gap-2">
              <NavLink to="/dashboard" className="nav-link" onClick={closeMenu}>
                Dashboard
              </NavLink>
              <NavLink to="/transactions" className="nav-link" onClick={closeMenu}>
                Transactions
              </NavLink>
              <NavLink to="/categories" className="nav-link" onClick={closeMenu}>
                Categories
              </NavLink>
              <NavLink to="/budgets" className="nav-link" onClick={closeMenu}>
                Budgets
              </NavLink>
            </nav>

            <button
              className="btn btn-pesa w-100 mt-4"
              onClick={handleLogout}
            >
              Log out
            </button>
          </aside>
        </>
      )}

      <div className={user ? "container pb-4" : ""}>
        <Routes>
          <Route
            path="/login"
            element={
              user ? <Navigate to="/dashboard" /> : <Login onLogin={setUser} />
            }
          />
          <Route
            path="/dashboard"
            element={user ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/transactions"
            element={user ? <Transactions /> : <Navigate to="/login" />}
          />
          <Route
            path="/categories"
            element={user ? <Categories /> : <Navigate to="/login" />}
          />
          <Route
            path="/budgets"
            element={user ? <Budgets /> : <Navigate to="/login" />}
          />
          <Route
            path="*"
            element={<Navigate to={user ? "/dashboard" : "/login"} />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
