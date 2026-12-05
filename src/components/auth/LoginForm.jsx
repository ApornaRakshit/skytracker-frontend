
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  LogIn,
  Loader2,
  AlertCircle,
  X,
  CheckCircle2
} from 'lucide-react';
import api from '../../services/api';

import LoginInput from './LoginInput';
import PasswordInput from './PasswordInput';

export default function LoginForm({
  onSubmit,
  submitting,
  serverError
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [rememberMe, setRememberMe] = useState(true);

  const [fieldErrors, setFieldErrors] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const resetToken = searchParams.get('reset_token') || '';

  const [forgotOpen, setForgotOpen] = useState(Boolean(resetToken));
  const [smtpEnabled, setSmtpEnabled] = useState(0);
  const [fpEmail, setFpEmail] = useState('');
  const [fpNewPassword, setFpNewPassword] = useState('');
  const [fpConfirmPassword, setFpConfirmPassword] = useState('');
  const [fpLoading, setFpLoading] = useState(false);
  const [fpStatus, setFpStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    if (resetToken) {
      setForgotOpen(true);
    }
  }, [resetToken]);

  const openForgotModal = async () => {
    setFpStatus({ type: '', message: '' });
    setFpNewPassword('');
    setFpConfirmPassword('');
    setForgotOpen(true);
    try {
      const res = await api.get('/auth/forgot-password-mode');
      setSmtpEnabled(Number(res.data?.smtpEnabled) === 1 ? 1 : 0);
    } catch {
      setSmtpEnabled(0);
    }
  };

  const closeForgotModal = () => {
    setForgotOpen(false);
    if (resetToken) {
      searchParams.delete('reset_token');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (fpLoading) return;
    setFpStatus({ type: '', message: '' });
    setFpLoading(true);
    try {
      if (resetToken) {
        const res = await api.post('/auth/reset-password', {
          token: resetToken,
          newPassword: fpNewPassword,
          confirmPassword: fpConfirmPassword
        });
        setFpStatus({ type: 'success', message: res.data.message });
      } else if (smtpEnabled === 0) {
        const res = await api.post('/auth/forgot-password', {
          email: fpEmail,
          newPassword: fpNewPassword,
          confirmPassword: fpConfirmPassword
        });
        setFpStatus({ type: 'success', message: res.data.message });
      } else {
        const res = await api.post('/auth/forgot-password', { email: fpEmail });
        setFpStatus({ type: 'success', message: res.data.message });
      }
    } catch (err) {
      setFpStatus({
        type: 'error',
        message: err.response?.data?.message || 'Request failed. Please try again.'
      });
    } finally {
      setFpLoading(false);
    }
  };

  const validate = () => {
    const errors = {};

    if (!email.trim()) {
      errors.email = 'Email address is required.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Password is required.';
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      email: email.trim(),
      password,
      rememberMe
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="aw-login-form"
      noValidate
    >

      {serverError && (
        <div
          className="aw-login-error"
          role="alert"
        >
          <AlertCircle size={18} />

          <span>{serverError}</span>
        </div>
      )}

      {/* Email */}
      <LoginInput
        id="admin-email"
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);

          setFieldErrors((prev) => ({
            ...prev,
            email: ''
          }));
        }}
        placeholder="admin@skytrackerbd.com"
        icon={Mail}
        autoComplete="username"
        required
        error={fieldErrors.email}
      />

      {/* Password */}
      <PasswordInput
        id="admin-password"
        label="Password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);

          setFieldErrors((prev) => ({
            ...prev,
            password: ''
          }));
        }}
        placeholder="Enter your password"
        error={fieldErrors.password}
      />

      {/* Remember & Forgot Password */}
      <div className="aw-login-options">

        <label className="aw-remember-label">

          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) =>
              setRememberMe(e.target.checked)
            }
          />

          <span className="aw-custom-checkbox" />

          <span>Remember Me</span>

        </label>

        <button
          type="button"
          onClick={openForgotModal}
          className="aw-forgot-password bg-transparent border-0 p-0 cursor-pointer"
        >
          Forgot Password?
        </button>

      </div>

      {/* Login Button */}
      <div className="aw-login-submit-wrap">
        <button
          type="submit"
          disabled={submitting}
          className="aw-login-button"
          aria-busy={submitting}
        >
          {submitting ? (
            <>
              <Loader2
                size={17}
                className="aw-button-spinner"
              />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <LogIn size={17} />
              <span>Login</span>
            </>
          )}
        </button>
      </div>

      {forgotOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0b111e] p-6 text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">
                {resetToken ? 'Reset Password' : 'Forgot Password'}
              </h3>
              <button
                type="button"
                onClick={closeForgotModal}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            {fpStatus.message && (
              <div
                className={`flex items-center gap-2 p-3 rounded-lg text-xs border ${
                  fpStatus.type === 'success'
                    ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300'
                    : 'bg-red-950/60 border-red-700 text-red-300'
                }`}
              >
                {fpStatus.type === 'success' ? (
                  <CheckCircle2 size={16} className="shrink-0" />
                ) : (
                  <AlertCircle size={16} className="shrink-0" />
                )}
                <span>{fpStatus.message}</span>
              </div>
            )}

            <div className="space-y-3">
              {!resetToken && (
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Admin Email *</label>
                  <input
                    type="email"
                    required
                    value={fpEmail}
                    onChange={(e) => setFpEmail(e.target.value)}
                    placeholder="admin@skytrackerbd.com"
                    className="w-full bg-[#060D1C] border border-white/15 focus:border-[#00E676] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              )}

              {(resetToken || smtpEnabled === 0) && (
                <>
                  <div>
                    <label className="block text-xs text-gray-300 mb-1">New Password *</label>
                    <input
                      type="password"
                      required
                      value={fpNewPassword}
                      onChange={(e) => setFpNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full bg-[#060D1C] border border-white/15 focus:border-[#00E676] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 mb-1">Confirm Password *</label>
                    <input
                      type="password"
                      required
                      value={fpConfirmPassword}
                      onChange={(e) => setFpConfirmPassword(e.target.value)}
                      placeholder="Re-enter new password"
                      className="w-full bg-[#060D1C] border border-white/15 focus:border-[#00E676] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>
                </>
              )}

              <div className="pt-1 flex justify-center">
                <button
                  type="button"
                  onClick={handleForgotSubmit}
                  disabled={fpLoading}
                  className="min-w-[180px] px-7 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#00c864] via-[#00b8d9] to-[#2563eb] text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition disabled:opacity-60"
                >
                  {fpLoading
                    ? 'Please wait...'
                    : resetToken || smtpEnabled === 0
                      ? 'Update Password'
                      : 'Send Reset Link'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </form>
  );
}
