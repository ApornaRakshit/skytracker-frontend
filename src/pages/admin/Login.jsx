
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

import BrandLogo from '../../components/auth/BrandLogo';
import LoginForm from '../../components/auth/LoginForm';
import AuthFooter from '../../components/auth/AuthFooter';

import loginImg from '../../assets/images/homepage/loginImg.png';

import '../../components/admin/login.css';

function Login() {
  const navigate = useNavigate();

  const {
    login,
    admin,
    loading: authLoading
  } = useAuth();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && admin) {
      navigate('/admin', { replace: true });
    }
  }, [admin, authLoading, navigate]);

  const handleLogin = async ({
    email,
    password,
    rememberMe
  }) => {
    setError('');
    setSubmitting(true);

    try {
      // Keep your existing AuthContext authentication.
      // The third argument is optional for backward compatibility.
      await login(email, password, rememberMe);

      navigate('/admin', { replace: true });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        (err.request
          ? 'Unable to connect to the server. Please try again.'
          : 'Invalid email or password. Please try again.');

      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || admin) {
    return (
      <div className="aw-login-checking">
        <div className="aw-loading-spinner" />
        <p>Checking admin session...</p>
      </div>
    );
  }

  return (
    <div
      className="aw-login-page"
      style={{
        '--login-background': `url("${loginImg}")`
      }}
    >
      {/* Background overlays */}
      <div
        className="aw-login-overlay"
        aria-hidden="true"
      />

      {/* Main Content */}
      <main className="aw-login-main">

        {/* LEFT SECTION */}
        <section className="aw-login-brand">

          <div className="aw-login-copy">

            <div className="aw-login-main-logo">
              <BrandLogo />
            </div>

            <div className="aw-login-heading-wrap">

              <h1 className="aw-login-title">
                <span className="aw-title-ai">AI</span>{' '}
                Workspace Center

                <span className="aw-title-panel">
                  Admin Panel
                </span>
              </h1>

              <p className="aw-login-description">
                Manage Your AI Workspace Platform
                with Ease and Power.
              </p>

            </div>

          </div>

          {/* Background AI illustration is already inside loginImg.png.
              Keep this area free of additional text and images. */}
          <div
            className="aw-login-visual-space"
            aria-hidden="true"
          />

        </section>

        {/* RIGHT SECTION */}
        <section className="aw-login-form-area">

          <div className="aw-login-card-border">

            <div className="aw-login-card">

              <div className="aw-login-card-heading">

                <BrandLogo centered />

                <h2>Admin Login</h2>

                <p>
                  Sign in to access your admin dashboard.
                </p>

              </div>

              <LoginForm
                onSubmit={handleLogin}
                submitting={submitting}
                serverError={error}
              />

              <div className="aw-login-card-bottom">
                <span className="aw-status-dot" />
                Secure Administrator Authentication
              </div>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <AuthFooter />

    </div>
  );
}

export default Login;
