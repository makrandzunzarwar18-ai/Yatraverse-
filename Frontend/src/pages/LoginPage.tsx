import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';
import logoImg from '../assets/teal-globe-logo.png';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: { pathname?: string; search?: string } })?.from;
  const redirectTo = fromPath?.pathname ? `${fromPath.pathname}${fromPath.search || ''}` : '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Please provide both your email address and password.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await authService.login(trimmedEmail, password);
      if (res.error) {
        setError(res.error);
        return;
      }
      navigate(redirectTo === '/login' || redirectTo === '/signup' ? '/' : redirectTo, {
        replace: true,
      });
    } catch (err: any) {
      setError(err?.message || 'Unable to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="flex items-center gap-2.5">
            <img
              alt="Yatraverse Logo"
              src={logoImg}
              className="w-10 h-10 object-contain"
            />
            <span className="font-headline text-2xl font-bold text-on-surface tracking-tight">
              Yatraverse
            </span>
          </div>
          <p className="font-body-sm text-xs text-on-surface-variant">
            Discover More. Travel Smarter.
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-surface-container-lowest p-8 sm:p-10 rounded-3xl shadow-md border border-outline-variant/20 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center mx-auto mb-2 font-bold">
              <span className="material-symbols-outlined text-2xl">lock</span>
            </div>
            <h1 className="font-headline text-headline-sm text-on-surface font-bold">
              Sign In
            </h1>
          </div>

          {error && (
            <div className="p-3.5 rounded-2xl bg-error-container text-on-error-container font-headline text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-base shrink-0">error</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold disabled:opacity-60"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="font-headline text-xs text-secondary font-bold">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="font-headline text-xs text-primary hover:underline font-semibold"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold disabled:opacity-60"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin"></span>
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Log In</span>
              )}
            </button>
          </form>

          <p className="font-body-sm text-xs text-center text-on-surface-variant pt-1">
            Don't have an account?{' '}
            <Link
              to="/signup"
              state={{ from: fromPath }}
              className="text-primary font-headline font-bold hover:underline"
            >
              Sign up now
            </Link>
          </p>

          <div className="pt-2 border-t border-surface-container text-center">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-xs font-headline text-secondary hover:text-primary font-semibold transition-colors"
            >
              <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
              <span>Administrator Portal &rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
