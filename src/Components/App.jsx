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
    try {
      await api.post("/logout");
    } catch (err) {
      console.log(err);
    }
    setUser(null);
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
        <nav className="navbar navbar-expand pesa-navbar mb-4">
          <div className="container">
            <Link to="/dashboard" className="navbar-brand">
              <span className="brand-mark"></span>
              <span>PesaPlan</span>
            </Link>

            <div className="d-flex flex-wrap align-items-center gap-2">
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
          </div>
        </nav>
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
