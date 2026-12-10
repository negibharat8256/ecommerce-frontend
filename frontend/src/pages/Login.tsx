import { useState, type FormEvent } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const from = location.state?.from || "/products";

  const useDemoAccount = () => {
    setEmail("demo@eshop.com");
    setPassword("Demo1234!");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !password || (mode === "register" && !name)) {
      toast.error(mode === "register" ? "Name, email, and password are required" : "Email and password are required");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "register") {
        await register(name, email, password);
        toast.success("Account created successfully");
      } else {
        await login(email, password);
        toast.success("Logged in successfully");
      }
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="auth-shell">
        <aside className="auth-showcase">
          <div className="auth-showcase-top">
            <span className="auth-logo-mark">e</span>
            <span>everyday<span className="auth-logo-dot">.</span></span>
          </div>
          <div className="auth-showcase-copy">
            <p className="auth-kicker">A LITTLE MORE YOU</p>
            <h1>Good finds<br />feel even<br /><em>better</em> here.</h1>
            <p>Sign in to keep your favorites close and pick up right where you left off.</p>
          </div>
          <div className="auth-illustration" aria-hidden="true">
            <div className="auth-sun" />
            <div className="auth-arch" />
            <div className="auth-plant plant-one" />
            <div className="auth-plant plant-two" />
            <span className="auth-sparkle auth-sparkle-one">✳</span>
            <span className="auth-sparkle auth-sparkle-two">✦</span>
            <span className="auth-art-caption">THE EVERYDAY EDIT · EST. FOR YOU</span>
          </div>
          <p className="auth-showcase-foot">Thoughtful picks. A smoother kind of shopping.</p>
        </aside>

        <section className="auth-form-panel">
          <div className="auth-mobile-brand">
            <span className="auth-logo-mark">e</span>
            <span>everyday<span className="auth-logo-dot">.</span></span>
          </div>
          <div className="auth-form-content">
            <p className="auth-form-eyebrow">{mode === "login" ? "WELCOME BACK" : "JOIN THE EVERYDAY EDIT"}</p>
            <h2>{mode === "login" ? "Sign in to your account" : "Create your account"}</h2>
            <p className="login-subtitle">
              {mode === "login" ? "Your next favorite is just around the corner." : "A few details and you're ready to explore."}
            </p>

            {mode === "login" && (
              <button type="button" className="demo-fill-btn" onClick={useDemoAccount}>
                <span className="demo-fill-icon">✦</span>
                <span><strong>Just browsing?</strong><small>Fill in the demo account for a quick look</small></span>
                <span className="demo-fill-arrow">↗</span>
              </button>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              {mode === "register" && (
                <div className="form-group">
                  <label htmlFor="name">Your name</label>
                  <input id="name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" placeholder="How should we call you?" required minLength={2} />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="password-field">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    minLength={8}
                    required
                  />
                  <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"}>
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button className="login-btn" type="submit" disabled={submitting}>
                {submitting ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
                {!submitting && <span aria-hidden="true">→</span>}
              </button>
            </form>

            <div className="auth-switch">
              <span>{mode === "login" ? "New to everyday?" : "Already have an account?"}</span>
              <button
                type="button"
                onClick={() => setMode((current) => current === "login" ? "register" : "login")}
              >
                {mode === "login" ? "Create an account" : "Sign in"}
              </button>
            </div>

            <p className="auth-secure-note"><span>♧</span> Your details are securely protected.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;
