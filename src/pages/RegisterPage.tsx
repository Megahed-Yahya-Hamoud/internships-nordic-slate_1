import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { normalizeApiError } from "@/api/httpClient";
import { useToast } from "@/context/ToastContext";
import { registerUser } from "@/services/authService";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (username.trim().length < 4) {
      showToast("Username must be at least 4 characters.", "error");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }
    if (password.length < 6) {
      showToast("Password must be at least 6 characters.", "error");
      return;
    }
    if (password !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const result = await registerUser({
        username: username.trim(),
        email: email.trim(),
        password,
      });
      if (result.persistedRemotely) {
        showToast("Account created! Please log in.", "success");
      } else {
        showToast("Account created for this browser session! Please log in.", "info");
      }
      navigate("/login");
    } catch (err) {
      showToast(normalizeApiError(err, "Registration failed."), "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="ns-container" style={{ paddingTop: 52, paddingBottom: 48 }}>
      <div className="ns-card" style={{ maxWidth: 440, margin: "0 auto", padding: 30 }}>
        <h1 style={{ fontSize: 26, marginBottom: 6 }}>Sign up &amp; apply for free</h1>
        <p style={{ margin: "0 0 22px", fontSize: 14, color: "var(--ns-text-muted)" }}>
          Join 300K+ hiring partners and 21M+ students.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="ns-field">
            <label className="ns-label" htmlFor="reg-username">Username</label>
            <input
              id="reg-username"
              className="ns-input"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="johndoe"
              required
            />
          </div>

          <div className="ns-field">
            <label className="ns-label" htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              className="ns-input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="ns-field">
            <label className="ns-label" htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              className="ns-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="6+ characters"
              required
            />
          </div>

          <div className="ns-field">
            <label className="ns-label" htmlFor="reg-confirm">Confirm Password</label>
            <input
              id="reg-confirm"
              className="ns-input"
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Repeat password"
              required
            />
          </div>

          <button
            type="submit"
            className="ns-btn ns-btn-primary"
            disabled={submitting}
            style={{ width: "100%", padding: "11px 16px", marginTop: 8 }}>
            {submitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: 13, color: "var(--ns-text-muted)", marginTop: 18, marginBottom: 0 }}>
          Already registered?{" "}
          <Link to="/login" style={{ color: "var(--ns-primary)", fontWeight: 600 }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
