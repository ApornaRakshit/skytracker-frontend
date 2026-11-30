
import { useState, useEffect } from 'react';

import {
  LockKeyhole,
  Mail,
  ArrowRight
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

function Login() {
  const navigate = useNavigate();

  const { login, admin, loading: authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Redirect an authenticated administrator
  useEffect(() => {
    if (!authLoading && admin) {
      navigate('/admin', { replace: true });
    }
  }, [admin, authLoading, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setSubmitting(true);

    try {
      await login(email, password);

      navigate('/admin', { replace: true });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to login. Please try again.'
      );

    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || admin) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        Checking session...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-8">

          <div className="w-16 h-16 bg-red-600 mx-auto flex items-center justify-center rounded-xl mb-5">
            <span className="text-2xl font-black text-white">
              ST
            </span>
          </div>

          <h1 className="text-3xl font-bold text-white">
            SKY TRACKER
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Administrator Control Panel
          </p>

        </div>

        {/* Login Form */}
        <div className="bg-[#111111] border border-[#292929] rounded-xl p-8">

          <h2 className="text-2xl font-bold text-white mb-2">
            Welcome Back
          </h2>

          <p className="text-gray-400 text-sm mb-7">
            Sign in to manage your website.
          </p>

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="mb-5">

              <label
                htmlFor="admin-email"
                className="block text-gray-300 text-sm mb-2"
              >
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-12 bg-black border border-[#333] rounded-lg pl-11 pr-4 text-white outline-none focus:border-red-600"
                />

              </div>

            </div>

            {/* Password */}
            <div className="mb-6">

              <label
                htmlFor="admin-password"
                className="block text-gray-300 text-sm mb-2"
              >
                Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-12 bg-black border border-[#333] rounded-lg pl-11 pr-4 text-white outline-none focus:border-red-600"
                />

              </div>

            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="bg-red-950 border border-red-800 text-red-300 rounded-lg p-3 text-sm mb-5"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition"
            >
              {submitting ? 'Signing in...' : 'Sign In'}

              {!submitting && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="text-center text-gray-600 text-xs mt-7">
            Sky Tracker Limited © 2026
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
