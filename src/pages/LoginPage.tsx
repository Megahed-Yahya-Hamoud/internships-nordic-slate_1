import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { normalizeApiError } from "@/api/httpClient";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { loginUser } from "@/services/authService";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { loginSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      showToast("Please enter both email and password.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const matched = await loginUser({ email, password });
      if (matched) {
        loginSession(matched);
        showToast("Welcome back! Logged in successfully.", "success");
        navigate("/");
      } else {
        showToast("Invalid email or password.", "error");
      }
    } catch (err) {
      showToast(normalizeApiError(err, "Login failed."), "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="ns-container" style={{ paddingTop: 64, paddingBottom: 48 }}>
      <div className="ns-card" style={{ maxWidth: 420, margin: "0 auto", padding: 30 }}>
        <h1 style={{ fontSize: 26, marginBottom: 6 }}>Welcome back</h1>
        <p style={{ margin: "0 0 22px", fontSize: 14, color: "var(--ns-text-muted)" }}>
          Sign in to apply for internships, jobs, and courses.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="ns-field">
            <label className="ns-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              className="ns-input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="ns-field">
            <label className="ns-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              className="ns-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="ns-btn ns-btn-primary"
            disabled={submitting}
            style={{ width: "100%", padding: "11px 16px", marginTop: 8 }}>
            {submitting ? "Signing in..." : "Log in"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: 13, color: "var(--ns-text-muted)", marginTop: 18, marginBottom: 0 }}>
          Don&apos;t have an account?{" "}
          <Link to="/register" style={{ color: "var(--ns-primary)", fontWeight: 600 }}>
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
}
