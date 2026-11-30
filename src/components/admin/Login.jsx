import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../auth/BrandLogo';
import LoginForm from '../auth/LoginForm';
import AuthFooter from '../auth/AuthFooter';
import loginImg from '../../assets/images/homepage/loginImg.png';

function Login() {
  const navigate = useNavigate();
  const { login, admin, loading: authLoading } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && admin) {
      navigate('/admin', { replace: true });
    }
  }, [admin, authLoading, navigate]);

  const handleLogin = async ({ email, password }) => {
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Invalid email or password. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || admin) {
    return (
      <div className="min-h-screen bg-[#020711] flex items-center justify-center text-white text-sm">
        Checking session...
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen bg-[#020711] text-white flex flex-col justify-between overflow-x-hidden"
      style={{
        backgroundImage: `url(${loginImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Subtle dark overlay for readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#020711]/45"
      />

      {/* Main 2-Column Content */}
      <main className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 py-8 lg:py-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Section: Branding & Heading (55-60%) */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6 self-stretch py-2">
          <div className="space-y-4 max-w-xl">
            <BrandLogo />

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight pt-2">
              <span className="text-[#00E676]">AI</span>{' '}
              <span className="text-white">Workspace Center</span>
              <br />
              <span className="bg-gradient-to-r from-[#00E676] via-[#00D9FF] to-[#1677FF] bg-clip-text text-transparent">
                Admin Panel
              </span>
            </h1>
            <p className="text-sm sm:text-base text-gray-300 max-w-md leading-relaxed">
              Manage Your AI Workspace Platform with Ease and Power.
            </p>
          </div>
          <div className="hidden lg:block h-44" aria-hidden="true" />
        </div>

        {/* Right Section: Glassmorphism Login Card (40-45%) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            className="w-full max-w-md p-[1.5px] rounded-2xl shadow-[0_0_50px_rgba(0,217,255,0.18)]"
            style={{
              background: 'linear-gradient(135deg, #00E676 0%, #00D9FF 35%, #1677FF 70%, #A855F7 100%)'
            }}
          >
            <div className="bg-[#060D1C]/95 backdrop-blur-xl rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="text-center space-y-2">
                <BrandLogo centered />
                <h2 className="text-2xl font-bold text-white pt-2">Admin Login</h2>
                <p className="text-xs sm:text-sm text-gray-400">
                  Sign in to access your admin dashboard.
                </p>
              </div>

              <LoginForm
                onSubmit={handleLogin}
                submitting={submitting}
                serverError={error}
              />
            </div>
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}

export default Login;
