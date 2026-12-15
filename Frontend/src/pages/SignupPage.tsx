import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';
import logoImg from '../assets/teal-globe-logo.png';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: { pathname?: string; search?: string } })?.from;
  const redirectTo = fromPath?.pathname ? `${fromPath.pathname}${fromPath.search || ''}` : '/';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreeTerms) {
      setError('Please accept the Terms and Privacy Policy to continue.');
      return;
    }

    setLoading(true);
    try {
      const res = await authService.signup(trimmedName, trimmedEmail, password);
      if (res.error) {
        setError(res.error);
        return;
      }
      navigate(redirectTo === '/login' || redirectTo === '/signup' ? '/' : redirectTo, {
        replace: true,
      });
    } catch (err: any) {
      setError(err?.message || 'Unable to create account. Please try again.');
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

        {/* Signup Card */}
        <div className="bg-surface-container-lowest p-8 sm:p-10 rounded-3xl shadow-md border border-outline-variant/20 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center mx-auto mb-2 font-bold">
              <span className="material-symbols-outlined text-2xl">person_add</span>
            </div>
            <h1 className="font-headline text-headline-sm text-on-surface font-bold">
              Create Your Yatraverse Account
            </h1>
            <p className="font-body-sm text-xs text-on-surface-variant">
              Save custom journeys, customize trip parameters, and explore India your way.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-2xl bg-error-container text-on-error-container font-headline text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-base shrink-0">error</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                disabled={loading}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold disabled:opacity-60"
              />
            </div>

            <div>
              <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@domain.com"
                className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold disabled:opacity-60"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="font-headline text-xs text-secondary font-bold">
                  Password *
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
                placeholder="At least 6 characters"
                className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold disabled:opacity-60"
              />
            </div>

            <div>
              <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                Confirm Password *
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                disabled={loading}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold disabled:opacity-60"
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="rounded text-primary accent-primary"
              />
              <span className="font-body-sm text-xs text-on-surface-variant">
                I accept the{' '}
                <Link to="/terms" className="text-primary hover:underline">
                  Terms
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin"></span>
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>

          <p className="font-body-sm text-xs text-center text-on-surface-variant">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-headline font-bold hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
