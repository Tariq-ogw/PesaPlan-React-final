import { useState } from "react";
import api from "../api";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");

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
      setError(
        (err.response && err.response.data && err.response.data.error) ||
          "Something went wrong. Please try again."
      );
    }
  }

  return (
    <div className="container py-5 login-box">
      <h1 className="h3 text-center fw-bold text-success mb-2">PesaPlan</h1>
      <p className="text-center text-muted mb-4">
        {isRegister ? "Create an account" : "Log in to your account"}
      </p>

      <form className="card card-body" onSubmit={handleSubmit}>
        {isRegister && (
          <input
            className="form-control mb-3"
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        <input
          className="form-control mb-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <button type="submit" className="btn btn-success w-100">
          {isRegister ? "Register" : "Log in"}
        </button>

        <button
          type="button"
          className="btn btn-link mt-2"
          onClick={() => {
            setIsRegister(!isRegister);
            setError("");
            setMessage("");
          }}
        >
          {isRegister ? "Already have an account? Log in" : "Create an account"}
        </button>
      </form>
    </div>
  );
}

export default Login;
