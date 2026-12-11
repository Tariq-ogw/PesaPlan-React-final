import { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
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
    return <p className="p-4">Loading...</p>;
  }

  return (
    <div className="bg-light min-vh-100">
      {user && (
        <nav className="navbar navbar-expand navbar-light bg-white border-bottom mb-4">
          <div className="container">
            <Link to="/dashboard" className="navbar-brand fw-bold text-success">
              PesaPlan
            </Link>

            <div className="d-flex align-items-center gap-3">
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
              <Link to="/transactions" className="nav-link">
                Transactions
              </Link>
              <Link to="/categories" className="nav-link">
                Categories
              </Link>
              <Link to="/budgets" className="nav-link">
                Budgets
              </Link>
              <span className="text-muted">Hi, {user.name}</span>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          </div>
        </nav>
      )}

      <div className="container pb-4">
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
