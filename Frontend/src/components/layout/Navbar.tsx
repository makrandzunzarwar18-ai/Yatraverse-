import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { authService, AUTH_CHANGE_EVENT } from '../../services/authService';
import logoImg from '../../assets/teal-globe-logo.png';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => authService.getCurrentUser());

  useEffect(() => {
    const handleAuthChange = () => {
      setCurrentUser(authService.getCurrentUser());
    };
    window.addEventListener(AUTH_CHANGE_EVENT, handleAuthChange);
    window.addEventListener('storage', handleAuthChange);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, handleAuthChange);
      window.removeEventListener('storage', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    authService.logout();
    setMobileMenuOpen(false);
    navigate('/', { replace: true });
  };

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Explore', path: '/explore' },
    { label: 'Plan a Trip', path: '/plan-a-trip' },
    { label: 'Experiences', path: '/experiences' },
    { label: 'About', path: '/about' },
    { label: 'Saved Trips', path: '/saved-trips' },
    { label: 'Help', path: '/help' }
    
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant/30 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-6">

        {/* Brand Logo */}
        <div className="flex items-center shrink-0">
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group">
            <img
              alt="Yatraverse Travel Logo"
              className="w-[40px] h-[48px] md:w-[48px] md:h-[48px] object-contain shrink-0"
              src={logoImg}
            />
            <span className="font-headline text-headline-sm text-2xl md:text-3xl text-on-surface tracking-tight group-hover:text-primary transition-colors font-bold">
              Yatraverse
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `font-headline text-label-md transition-colors py-2 shrink-0 ${isActive ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link
            to="/list-business"
            className="hidden md:inline-flex font-headline text-label-md text-on-surface-variant hover:text-primary transition-colors px-2 py-1 font-semibold"
          >
            List Your Business
          </Link>

          {currentUser.is_guest ? (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex font-headline text-label-md text-on-surface hover:text-primary transition-colors px-3 py-2 font-semibold"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center font-headline text-label-md text-on-primary bg-primary-container hover:bg-primary px-5 py-2.5 rounded-full transition-all shadow-[0_2px_8px_-2px_rgba(11,31,51,0.08)] font-semibold"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <div className="hidden sm:flex items-center gap-3">
              <span className="font-headline text-label-md text-primary font-bold">
                Hi, {currentUser.name.split(' ')[0]}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 font-headline text-xs text-on-surface-variant hover:text-on-error-container hover:bg-error-container px-3.5 py-2 rounded-full transition-colors font-bold"
                title="Log out"
              >
                <span className="material-symbols-outlined text-sm">logout</span>
                <span>Log Out</span>
              </button>
            </div>
          )}

          {/* Profile Avatar */}
          <div className="flex items-center pl-1 sm:pl-2">
            <Link
              to="/profile"
              className="p-0.5 rounded-full ring-2 ring-primary-fixed hover:ring-primary transition-all"
              title="Profile & Settings"
            >
              <img
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
                src={currentUser.avatar_url || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCS-dBtFysCXSgZWZkzl3Jylyg2olpd-lJ_Ktb_1uTTRdTMCrHJb_edY0mD9coMEUK_sSKDR-cF8tdIaZGvnEE3T8tSb-MHLwDPL9n-zfymOOhE8EEbEAfkl2UMgMTGSlUN_LIc8NIbc9nRkC1eERFop6Ircnmo9H6iUs5lx4ZIWegTAuJXNQDYevGtrjj_3B1Uc_4GZ2WdCH0IvOUR1u8hK__-zqTJ9Vo5w5RgiyDxAI10Ld5rxWaz4A'}
              />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="xl:hidden p-2 rounded-xl text-on-surface hover:bg-surface-container transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-b border-outline-variant/30 px-6 py-6 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `font-headline text-base py-2.5 px-3 rounded-xl transition-colors ${isActive ? 'bg-surface-container text-primary font-bold' : 'text-on-surface hover:bg-surface-container-low'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/list-business"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-base py-2.5 px-3 rounded-xl text-on-surface hover:bg-surface-container-low font-semibold flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-primary text-xl">add_business</span>
              <span>List Your Business</span>
            </Link>
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-base py-2.5 px-3 rounded-xl text-on-surface hover:bg-surface-container-low font-semibold flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-primary text-xl">account_circle</span>
              <span>Profile & Travel Style</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-surface-container flex flex-col gap-2.5">
            <Link
              to="/plan-a-trip"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full bg-primary-container text-on-primary font-headline text-center font-bold shadow-sm"
            >
              Plan Your Trip
            </Link>
            {currentUser.is_guest ? (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-headline text-sm font-bold text-center transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-full border border-primary text-primary hover:bg-primary-fixed/30 font-headline text-sm font-bold text-center transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-3 rounded-full bg-surface-container hover:bg-error-container hover:text-on-error-container text-on-surface-variant font-headline text-sm font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span>Log Out</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
