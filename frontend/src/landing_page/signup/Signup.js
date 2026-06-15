import React, { useState, useEffect } from "react";
import api from "../../api";
import "./Signup.css";

export default function Signup() {
  const [isLogin, setIsLogin] = useState(false);

  // Signup Form Fields
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // Login Form Fields
  const [identifier, setIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // UX & API States
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const getDefaultDashboardPort = () => {
    if (process.env.REACT_APP_DASHBOARD_PORT) {
      return Number(process.env.REACT_APP_DASHBOARD_PORT);
    }
    if (typeof window !== "undefined") {
      return window.location.port === "3000" ? 3001 : 3000;
    }
    return 3000;
  };

  const [dashboardPort, setDashboardPort] = useState(getDefaultDashboardPort());

  const getDashboardUrl = () => {
    if (process.env.REACT_APP_DASHBOARD_URL) {
      return process.env.REACT_APP_DASHBOARD_URL;
    }
    if (typeof window !== "undefined" && window.location.hostname.includes("onrender.com")) {
      const dashboardHost = window.location.hostname.replace("landing", "dashboard");
      return `https://${dashboardHost}`;
    }
    return `http://localhost:${dashboardPort}`;
  };

  const dashboardUrl = getDashboardUrl();

  // Reset errors and fields when switching tabs
  useEffect(() => {
    setErrors({});
    setServerError("");
  }, [isLogin]);

  // Client-side validations for Signup
  const validateSignup = () => {
    const tempErrors = {};
    if (!username.trim()) {
      tempErrors.username = "Username is required";
    } else if (username.length < 3) {
      tempErrors.username = "Username must be at least 3 characters";
    }

    if (!email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      tempErrors.email = "Enter a valid email address";
    }

    if (!phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(phone)) {
      tempErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!password) {
      tempErrors.password = "Password is required";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Client-side validations for Login
  const validateLogin = () => {
    const tempErrors = {};
    if (!identifier.trim()) {
      tempErrors.identifier = "Username, email, or mobile number is required";
    }
    if (!loginPassword) {
      tempErrors.loginPassword = "Password is required";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Handler for Signup Submission
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validateSignup()) return;

    setLoading(true);
    try {
      const response = await api.post("/signup", {
        username,
        email,
        phone,
        password,
      });
      setLoading(false);
      setSuccessMessage("Account created successfully! Preparing your workstation...");
      setSuccess(true);

      // Persist user locally
      localStorage.setItem("user", JSON.stringify(response.data.user));
    } catch (err) {
      setLoading(false);
      if (err.response && err.response.data && err.response.data.error) {
        setServerError(err.response.data.error);
      } else {
        setServerError("Unable to connect to authentication server. Please verify the backend is running.");
      }
    }
  };

  // Handler for Login Submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validateLogin()) return;

    setLoading(true);
    try {
      const response = await api.post("/login", {
        identifier,
        password: loginPassword,
      });
      setLoading(false);
      setSuccessMessage("Authenticated successfully! Opening your trading terminal...");
      setSuccess(true);

      // Persist user locally
      localStorage.setItem("user", JSON.stringify(response.data.user));
    } catch (err) {
      setLoading(false);
      if (err.response && err.response.data && err.response.data.error) {
        setServerError(err.response.data.error);
      } else {
        setServerError("Unable to connect to authentication server. Please verify the backend is running.");
      }
    }
  };

  // Automated browser redirection once successfully authenticated
  useEffect(() => {
    if (success) {
      const redirectTimer = setTimeout(() => {
        window.location.href = dashboardUrl;
      }, 3500);
      return () => clearTimeout(redirectTimer);
    }
  }, [success, dashboardUrl]);

  return (
    <div className="signup-page-container">
      <div className="signup-card">
        {/* Left Visual Panel - Common for both views */}
        <div className="signup-left-panel">
          <img
            src="media/signup.png"
            alt="Zerodha Kite Trading Platform illustration"
            className="signup-illustration"
          />
          <div className="signup-features">
            <h3>Join 1.5+ Crore Investors</h3>
            <ul>
              <li>
                <i className="fa fa-check-circle" aria-hidden="true"></i>
                <span>₹0 Mutual funds & equity delivery trades</span>
              </li>
              <li>
                <i className="fa fa-check-circle" aria-hidden="true"></i>
                <span>Flat ₹20 for intraday and F&O trades</span>
              </li>
              <li>
                <i className="fa fa-check-circle" aria-hidden="true"></i>
                <span>Modern trading tools (Kite, Coin, Console)</span>
              </li>
              <li>
                <i className="fa fa-check-circle" aria-hidden="true"></i>
                <span>Award-winning education programs (Varsity)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Auth form Panel */}
        <div className="signup-right-panel">
          {success ? (
            /* Premium Success Panel */
            <div className="success-panel">
              <div className="success-icon-container">
                <i className="fa fa-check" aria-hidden="true"></i>
              </div>
              <h2 className="success-title">Welcome to Zerodha</h2>
              <p className="success-subtitle">{successMessage}</p>

              {/* Progress Redirector */}
              <div className="success-loader-bar">
                <div className="success-loader-fill"></div>
              </div>

              <a
                href={dashboardUrl}
                className="success-action-btn"
              >
                Go to Kite Dashboard
                <i className="fa fa-arrow-right" aria-hidden="true"></i>
              </a>

              {/* Advanced Dashboard Configuration Port in case they run it elsewhere */}
              <div className="port-config-wrapper">
                <label className="port-config-label" htmlFor="dash-port-input">
                  Kite Dashboard running on another port?
                </label>
                <div className="port-config-row">
                  <input
                    id="dash-port-input"
                    type="number"
                    value={dashboardPort}
                    onChange={(e) => setDashboardPort(Number(e.target.value))}
                    placeholder="3001"
                    className="port-config-input"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Signup / Login Form UI */
            <div>
              {/* Animated Switcher Tabs */}
              <div className="auth-tabs">
                <button
                  type="button"
                  className={`auth-tab-btn ${!isLogin ? "active" : ""}`}
                  onClick={() => setIsLogin(false)}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  className={`auth-tab-btn ${isLogin ? "active" : ""}`}
                  onClick={() => setIsLogin(true)}
                >
                  Sign In
                </button>
              </div>

              {serverError && (
                <div className="auth-alert">
                  <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                  <span>{serverError}</span>
                </div>
              )}

              {!isLogin ? (
                /* Registration Section */
                <form onSubmit={handleSignupSubmit} noValidate>
                  <h2 className="form-title">Open a free account</h2>
                  <p className="form-subtitle">
                    Enter your details below to create your trading account.
                  </p>

                  {/* Username */}
                  <div className="auth-form-group">
                    <label className="auth-input-label" htmlFor="signup-username">
                      Username
                    </label>
                    <div className="auth-input-wrapper">
                      <i className="fa fa-user" aria-hidden="true"></i>
                      <input
                        id="signup-username"
                        type="text"
                        placeholder="e.g. ankit19"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    {errors.username && (
                      <div className="validation-hint invalid">
                        <i className="fa fa-times-circle" aria-hidden="true"></i>
                        {errors.username}
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="auth-form-group">
                    <label className="auth-input-label" htmlFor="signup-email">
                      Email address
                    </label>
                    <div className="auth-input-wrapper">
                      <i className="fa fa-envelope" aria-hidden="true"></i>
                      <input
                        id="signup-email"
                        type="email"
                        placeholder="e.g. name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    {errors.email && (
                      <div className="validation-hint invalid">
                        <i className="fa fa-times-circle" aria-hidden="true"></i>
                        {errors.email}
                      </div>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="auth-form-group">
                    <label className="auth-input-label" htmlFor="signup-phone">
                      Mobile number
                    </label>
                    <div className="auth-input-wrapper">
                      <i className="fa fa-mobile" aria-hidden="true" style={{ fontSize: "1.4rem" }}></i>
                      <input
                        id="signup-phone"
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                        className="auth-input"
                        maxLength="10"
                        required
                      />
                    </div>
                    {errors.phone && (
                      <div className="validation-hint invalid">
                        <i className="fa fa-times-circle" aria-hidden="true"></i>
                        {errors.phone}
                      </div>
                    )}
                  </div>

                  {/* Password */}
                  <div className="auth-form-group">
                    <label className="auth-input-label" htmlFor="signup-password">
                      Password
                    </label>
                    <div className="auth-input-wrapper">
                      <i className="fa fa-lock" aria-hidden="true"></i>
                      <input
                        id="signup-password"
                        type="password"
                        placeholder="Choose a strong password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    {errors.password && (
                      <div className="validation-hint invalid">
                        <i className="fa fa-times-circle" aria-hidden="true"></i>
                        {errors.password}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="auth-submit-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="auth-spinner"></div>
                        <span>Creating Account...</span>
                      </>
                    ) : (
                      <span>Open Free Account</span>
                    )}
                  </button>
                </form>
              ) : (
                /* Login Section */
                <form onSubmit={handleLoginSubmit} noValidate>
                  <h2 className="form-title">Welcome back</h2>
                  <p className="form-subtitle">
                    Enter your credentials to log in to your Kite account.
                  </p>

                  {/* Identifier */}
                  <div className="auth-form-group">
                    <label className="auth-input-label" htmlFor="login-identifier">
                      Username, email, or mobile
                    </label>
                    <div className="auth-input-wrapper">
                      <i className="fa fa-user" aria-hidden="true"></i>
                      <input
                        id="login-identifier"
                        type="text"
                        placeholder="Username, email or mobile number"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    {errors.identifier && (
                      <div className="validation-hint invalid">
                        <i className="fa fa-times-circle" aria-hidden="true"></i>
                        {errors.identifier}
                      </div>
                    )}
                  </div>

                  {/* Password */}
                  <div className="auth-form-group">
                    <label className="auth-input-label" htmlFor="login-password">
                      Password
                    </label>
                    <div className="auth-input-wrapper">
                      <i className="fa fa-lock" aria-hidden="true"></i>
                      <input
                        id="login-password"
                        type="password"
                        placeholder="Enter password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    {errors.loginPassword && (
                      <div className="validation-hint invalid">
                        <i className="fa fa-times-circle" aria-hidden="true"></i>
                        {errors.loginPassword}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="auth-submit-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="auth-spinner"></div>
                        <span>Signing In...</span>
                      </>
                    ) : (
                      <span>Sign In</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
