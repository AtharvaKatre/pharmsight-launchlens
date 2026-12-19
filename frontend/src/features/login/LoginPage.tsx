import { useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { errorMessage } from "../../api/client";
import { useAuth } from "../../auth/AuthContext";
import { ErrorBanner } from "../../components/ErrorBanner";
import { LoadingState } from "../../components/LoadingState";

const AUTHOR_URL = "https://www.linkedin.com/in/atharvakatre/";
const REPO_URL = "https://github.com/AtharvaKatre/pharmsight-launchlens";

export function LoginPage() {
  const { status, login, sessionExpired } = useAuth();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (status === "loading") return <LoadingState label="Restoring your session…" fullPage />;
  if (status === "authenticated") return <Navigate to={redirectTo} replace />;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(errorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <div className="login">
      <section className="login__brand" aria-hidden="true">
        <div className="brand brand--inverse">
          <span className="brand__mark">
            <svg viewBox="0 0 32 32" width="22" height="22">
              <path d="M8 22l5-6 4 3 7-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          LaunchLens
        </div>
        <div className="login__pitch">
          <h2>Revenue forecasting for specialty brands</h2>
          <p>Model the patient funnel from prevalence to net revenue, compare scenarios side by side and keep every saved forecast on record.</p>
          <ul>
            <li>Ten-year patient-based forecasts</li>
            <li>Base, Upside and Downside scenarios</li>
            <li>Role-based access for forecasters and brand leads</li>
          </ul>
        </div>
        <p className="login__footnote">Forecast horizon 2027–2036</p>
      </section>

      <section className="login__panel">
        <form className="login__form" onSubmit={handleSubmit} noValidate={false}>
          <h1>Sign in</h1>
          <p className="muted">Use your LaunchLens account to continue.</p>

          {sessionExpired && !error && (
            <div className="banner banner--info" role="status">
              Your session has expired. Please sign in again.
            </div>
          )}
          {error && <ErrorBanner>{error}</ErrorBanner>}

          <label className="field">
            <span className="field__label">Email</span>
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
              autoFocus
            />
          </label>
          <label className="field">
            <span className="field__label">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
            />
          </label>

          <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </button>

          {(import.meta.env.DEV || import.meta.env.VITE_SHOW_DEMO_ACCOUNTS === "true") && (
            <details className="login__demo">
              <summary>Demo accounts</summary>
              <dl>
                <dt>Forecaster</dt>
                <dd>forecaster@example.com · Forecaster123!</dd>
                <dt>Brand Lead</dt>
                <dd>brandlead@example.com · BrandLead123!</dd>
              </dl>
            </details>
          )}
        </form>

        <footer className="login__credit">
          <span>
            Built by{" "}
            <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer">
              Atharva
            </a>
          </span>
          <span className="login__credit-sep" aria-hidden="true">
            ·
          </span>
          <a
            className="login__github"
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Source code on GitHub"
            title="Source code on GitHub"
          >
            <GitHubMark />
          </a>
        </footer>
      </section>
    </div>
  );
}

function GitHubMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
