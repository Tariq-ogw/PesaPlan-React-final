import { useState } from "react";
import api from "../api";
import { getError } from "./helpers";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      if (isRegister) {
        await api.post("/register", { name, email, password });
        setMessage("Account created! Please log in.");
        setIsRegister(false);
        setPassword("");
      } else {
        const res = await api.post("/login", { email, password });
        onLogin(res.data.user);
      }
    } catch (err) {
      setError(getError(err));
    }

    setSaving(false);
  }

  return (
    <div className="login-shell">
      <div className="login-glass">
        <div className="d-flex align-items-center gap-2 mb-3">
          <span className="brand-mark"></span>
          <span className="h5 mb-0 fw-bold">PesaPlan</span>
        </div>

        <form className="login-card" onSubmit={handleSubmit}>
          <h1 className="h4 fw-bold mb-3">
            {isRegister ? "Create Account" : "Login"}
          </h1>

          {isRegister && (
            <div className="mb-3">
              <label>Full name</label>
              <input
                className="form-control"
                type="text"
                placeholder="Enter full name"
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label>Email</label>
            <input
              className="form-control"
              type="email"
              placeholder="Enter email"
              maxLength={120}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              className="form-control"
              type="password"
              placeholder="Enter password"
              minLength={isRegister ? 8 : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="alert alert-danger py-2">{error}</div>}
          {message && <div className="alert alert-success py-2">{message}</div>}

          <button
            type="submit"
            className="btn btn-pesa w-100 mt-1"
            disabled={saving}
          >
            {saving
              ? "Please wait..."
              : isRegister
              ? "Register"
              : "Log in"}
          </button>

          <button
            type="button"
            className="btn btn-link login-toggle w-100 mt-2"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
              setMessage("");
            }}
          >
            {isRegister
              ? "Already have an account? Log in"
              : "Create an account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
