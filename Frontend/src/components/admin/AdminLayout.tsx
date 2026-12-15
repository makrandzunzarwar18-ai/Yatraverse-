import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { adminService } from '../../services/adminService';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const adminUser = adminService.getUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    adminService.logout();
    navigate('/admin/login');
  };

  const navItems = [
    {
      to: '/admin/dashboard',
      label: 'Overview & Metrics',
      icon: 'dashboard'
    },
    {
      to: '/admin/destinations',
      label: 'Manage Destinations',
      icon: 'explore'
    },
    {
      to: '/admin/destinations/new',
      label: 'Add Destination',
      icon: 'add_circle'
    }
  ];

  return (
    <div className="flex h-screen bg-surface overflow-hidden">
      
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-72 bg-surface-container-lowest border-r border-outline-variant/20 shrink-0 z-30">
        
        {/* Brand Header */}
        <div className="p-6 border-b border-surface-container">
          <Link to="/admin/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-bold shadow-sm">
              <span className="material-symbols-outlined text-2xl">travel_explore</span>
            </div>
            <div>
              <span className="font-headline font-bold text-lg text-on-surface tracking-tight block">
                Yatraverse
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-headline font-bold uppercase tracking-wider text-secondary">
            Management Modules
          </div>

          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-2xl font-headline text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`
              }
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}

          <div className="pt-6 px-3 py-2 text-[11px] font-headline font-bold uppercase tracking-wider text-secondary">
            Platform Links
          </div>

          <Link
            to="/explore"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-4 py-3 rounded-2xl font-headline text-sm font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-xl">open_in_new</span>
              <span>Explore Hub (Live)</span>
            </div>
            <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </Link>

          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-4 py-3 rounded-2xl font-headline text-sm font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-xl">home</span>
              <span>Public Homepage</span>
            </div>
            <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </Link>
        </nav>

        {/* Admin Session Profile & Logout */}
        <div className="p-4 border-t border-surface-container bg-surface-container-low/40">
          <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-container-lowest border border-outline-variant/20 mb-3">
            <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-headline text-xs font-bold text-on-surface truncate">
                {adminUser?.name || 'Administrator'}
              </p>
              <p className="font-body-sm text-[11px] text-on-surface-variant truncate">
                {adminUser?.email || 'admin@yatraverse.com'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-2.5 px-4 rounded-xl border border-error/30 hover:bg-error-container/20 text-error font-headline text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            <span>Sign Out Admin</span>
          </button>
        </div>

      </aside>

      {/* Main Work Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 bg-surface-container-lowest border-b border-outline-variant/20 px-6 flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-on-surface-variant hover:bg-surface-container"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>

            <div className="flex items-center gap-2 text-xs font-headline text-on-surface-variant">
              <span>Admin</span>
              <span>/</span>
              <span className="font-bold text-on-surface capitalize">
                {location.pathname.replace('/admin/', '').replace('/', ' ') || 'Dashboard'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/admin/destinations/new"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-container text-on-primary font-headline text-xs font-bold shadow-sm hover:bg-primary transition-all"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              <span>Add Destination</span>
            </Link>

            <Link
              to="/explore"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-semibold transition-all"
            >
              <span className="material-symbols-outlined text-sm">public</span>
              <span className="hidden md:inline">View Site</span>
            </Link>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
            <div className="relative w-72 bg-surface-container-lowest h-full p-6 flex flex-col justify-between z-10 shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-surface-container mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-headline font-bold text-lg text-on-surface">Yatraverse Admin</span>
                  </div>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded-lg hover:bg-surface-container">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <nav className="space-y-2">
                  {navItems.map(item => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-2xl font-headline text-sm font-semibold ${
                          isActive ? 'bg-primary-container text-on-primary' : 'text-on-surface-variant'
                        }`
                      }
                    >
                      <span className="material-symbols-outlined">{item.icon}</span>
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-2.5 rounded-xl border border-error/30 text-error font-headline text-xs font-bold flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">logout</span>
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

