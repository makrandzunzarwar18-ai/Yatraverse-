import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { UserProfile } from '../types/user';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserProfile>(authService.getCurrentUser());
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [style, setStyle] = useState<'budget' | 'balanced' | 'premium'>(user.preferred_style || 'balanced');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await authService.updateProfile({
      name,
      preferred_style: style
    });
    if (res.user) {
      setUser(res.user);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-12 py-12 w-full space-y-10">
      
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between p-8 rounded-3xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <img
            src={user.avatar_url || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCS-dBtFysCXSgZWZkzl3Jylyg2olpd-lJ_Ktb_1uTTRdTMCrHJb_edY0mD9coMEUK_sSKDR-cF8tdIaZGvnEE3T8tSb-MHLwDPL9n-zfymOOhE8EEbEAfkl2UMgMTGSlUN_LIc8NIbc9nRkC1eERFop6Ircnmo9H6iUs5lx4ZIWegTAuJXNQDYevGtrjj_3B1Uc_4GZ2WdCH0IvOUR1u8hK__-zqTJ9Vo5w5RgiyDxAI10Ld5rxWaz4A'}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover ring-4 ring-primary-fixed"
          />
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="font-headline text-headline-sm text-on-surface font-bold">{user.name}</h1>
              {user.is_guest && (
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container font-headline text-[10px] text-on-surface-variant font-bold">
                  Guest Explorer
                </span>
              )}
            </div>
            <p className="font-body-sm text-xs text-on-surface-variant">{user.email}</p>
            <p className="font-headline text-xs text-primary font-semibold mt-1">
              Member since {new Date(user.created_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/saved-trips"
            className="px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-headline text-xs font-bold transition-colors"
          >
            My Saved Trips
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded-full bg-surface-container hover:bg-error-container hover:text-on-error-container text-on-surface-variant font-headline text-xs font-bold transition-colors"
          >
            Log Out
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-green-100 text-green-800 font-headline text-xs flex items-center gap-2">
          <span className="material-symbols-outlined text-base">check_circle</span>
          <span>Preferences updated successfully!</span>
        </div>
      )}

      {/* Profile Settings Form */}
      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 space-y-6">
        <h2 className="font-headline text-base font-bold text-on-surface uppercase tracking-wider">
          Traveler Preferences & Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
            />
          </div>

          <div>
            <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
            />
          </div>
        </div>

        <div>
          <label className="block font-headline text-xs text-secondary font-bold mb-2">
            Preferred Spending Style
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'budget', label: 'Budget-Conscious (₹)' },
              { id: 'balanced', label: 'Balanced (₹₹)' },
              { id: 'premium', label: 'Premium (₹₹₹)' }
            ].map(s => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStyle(s.id as any)}
                className={`p-3 rounded-2xl font-headline text-xs font-bold border transition-colors ${
                  style === s.id
                    ? 'bg-primary-container text-on-primary border-primary'
                    : 'bg-surface-container-low text-on-surface border-transparent hover:bg-surface-container'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="px-8 py-3.5 rounded-full bg-primary text-on-primary hover:bg-primary-container font-headline text-xs font-bold shadow-sm transition-all"
          >
            Save Preferences
          </button>
        </div>
      </form>

    </div>
  );
};
