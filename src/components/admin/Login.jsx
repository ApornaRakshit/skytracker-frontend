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

      {/* Top Bar */}
      <header className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 pt-6">
        <BrandLogo />
      </header>

      {/* Main Flex Content */}
      <main className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 py-6 flex-1 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20">
        {/* Branding & Heading */}
        <div className="text-center lg:text-left space-y-3 max-w-lg">
          <h1 className="text-3xl sm:text-4xl lg:text-3xl font-bold leading-tight tracking-tight">
            <span className="text-[#00E676]">AI</span>{' '}
            <span className="text-white">Workspace Center</span>
            <br />
            <span className="bg-gradient-to-r from-[#00E676] via-[#00D9FF] to-[#1677FF] bg-clip-text text-transparent">
              Admin Panel
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-md mx-auto lg:mx-0 leading-relaxed">
            Manage Your AI Workspace Platform with Ease and Power.
          </p>
        </div>

        {/* Glassmorphism Login Card */}
        <div className="w-full max-w-[440px] flex justify-center">
          <div
            className="w-full max-w-[440px] p-[1.5px] rounded-[22px] shadow-[0_0_50px_rgba(0,217,255,0.14)]"
            style={{
              background: 'linear-gradient(135deg, rgba(0,230,118,0.55) 0%, rgba(0,217,255,0.48) 35%, rgba(22,119,255,0.48) 70%, rgba(168,85,247,0.45) 100%)'
            }}
          >
            <div className="bg-[#060D1C]/95 backdrop-blur-xl rounded-[20.5px] p-6 sm:p-8 space-y-6">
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
