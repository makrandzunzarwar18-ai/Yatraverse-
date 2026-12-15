import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/admin/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please provide your admin email and password.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await adminService.login(email.trim(), password.trim());
      if (res.success) {
        navigate(from, { replace: true });
      } else {
        setError(res.error || 'Authentication rejected. Verify admin credentials.');
      }
    } catch (err: any) {
      setError(err?.message || 'Server connection failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemoCreds = () => {
    setEmail('admin@yatraverse.com');
    setPassword('Admin@Yatraverse2026');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      
      {/* Background Decorative Blur */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full relative z-10">
        
        {/* Brand Header */}
        <div className="text-center mb-8 space-y-2">
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
            </div>
          </Link>
          <h1 className="font-display-hero text-headline-md sm:text-headline-lg text-on-surface font-bold tracking-tight">
            Yatraverse Admin Portal
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant max-w-xs mx-auto">
            Authorized administrator access to manage Indian destinations and ecosystem records.
          </p>
        </div>

        {/* Card */}
        <div className="bg-surface-container-lowest rounded-3xl p-8 sm:p-10 shadow-xl border border-outline-variant/30 space-y-6">
          
          {error && (
            <div className="p-4 rounded-2xl bg-error-container text-on-error-container font-headline text-xs flex items-center gap-3">
              <span className="material-symbols-outlined text-lg shrink-0">error</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-headline text-xs text-secondary font-bold mb-1.5 uppercase tracking-wider">
                Admin Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                  mail
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@yatraverse.com"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-sm text-on-surface focus:outline-none focus:border-primary transition-colors font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block font-headline text-xs text-secondary font-bold mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                  lock
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-11 pr-11 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-sm text-on-surface focus:outline-none focus:border-primary transition-colors font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                >
                  <span className="material-symbols-outlined text-lg">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-headline text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></div>
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-base">login</span>
                  <span>Sign In as Admin</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials Autofill Helper */}
          <div className="pt-4 border-t border-surface-container text-center space-y-2">
            <p className="font-body-sm text-xs text-on-surface-variant">
              Testing credentials available:
            </p>
            <button
              type="button"
              onClick={handleFillDemoCreds}
              className="px-3.5 py-1.5 rounded-full bg-surface-container hover:bg-surface-variant text-primary font-headline text-xs font-semibold transition-colors"
            >
              Fill Default Admin Credentials
            </button>
          </div>

        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-headline text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            <span>Return to Yatraverse Homepage</span>
          </Link>
        </div>

      </div>

    </div>
  );
};

