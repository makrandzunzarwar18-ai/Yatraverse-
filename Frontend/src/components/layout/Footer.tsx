import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/teal-globe-logo.png';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/30 text-on-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 pb-12 border-b border-outline-variant/30">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 sm:gap-2.5">
                <img 
                  alt="Yatraverse Travel Logo" 
                  className="w-[30px] h-[30px] md:w-[36px] md:h-[36px] object-contain shrink-0" 
                  src={logoImg}
                />
                <span className="font-headline text-headline-sm text-on-surface tracking-tight font-bold">
                  Yatraverse
                </span>
              </div>
              <p className="font-headline text-sm text-primary font-bold">
                Discover More. Travel Smarter.
              </p>
              <p className="font-body-md text-sm text-on-surface-variant max-w-sm leading-relaxed">
                AI-Powered travel planning, personalized itineraries, transparent INR budgets, and indigenous tourism discovery across India.
              </p>
            </div>
          </div>

          {/* Explore Col */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-headline text-sm text-on-surface font-bold tracking-tight uppercase">
              Explore
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/explore?region=west" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Goa & Konkan</Link></li>
              <li><Link to="/explore?region=north" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Ladakh & Spiti</Link></li>
              <li><Link to="/explore?region=south" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Kerala Backwaters</Link></li>
              <li><Link to="/explore?region=northeast" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Meghalaya & Ziro</Link></li>
              <li><Link to="/explore?filter=gems" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Hidden Gems</Link></li>
            </ul>
          </div>

          {/* Planning Col */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-headline text-sm text-on-surface font-bold tracking-tight uppercase">
              Planning
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/plan-a-trip" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">AI Trip Planner</Link></li>
              <li><Link to="/plan-a-trip" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Budget Calculator</Link></li>
              <li><Link to="/itinerary/itin-goa-5d" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Demo Itinerary</Link></li>
              <li><Link to="/saved-trips" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Saved Trips</Link></li>
            </ul>
          </div>

          {/* Community & Partners Col */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-headline text-sm text-on-surface font-bold tracking-tight uppercase">
              Community
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/list-business" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">List Your Business</Link></li>
              <li><Link to="/experiences" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Indigenous Guides</Link></li>
              <li><Link to="/about" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Ethical Tourism</Link></li>
              <li><Link to="/contact" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Help & Feedback</Link></li>
            </ul>
          </div>

          {/* Company & Legal Col */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-headline text-sm text-on-surface font-bold tracking-tight uppercase">
              Legal & Info
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">About Yatraverse</Link></li>
              <li><Link to="/contact" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="font-body-sm text-sm text-on-surface-variant hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link to="/admin/dashboard" className="font-body-sm text-sm text-secondary hover:text-primary transition-colors inline-flex items-center gap-1 font-semibold"><span className="material-symbols-outlined text-sm">admin_panel_settings</span>Admin Portal</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body-sm text-xs text-on-surface-variant text-center md:text-left">
            © {new Date().getFullYear()} Yatraverse. All rights reserved. Platform provides AI-generated travel estimates and curated tourism discovery. No financial transactions or bookings processed.
          </p>
          <div className="flex items-center gap-5 text-on-surface-variant">
            <Link to="/explore" className="hover:text-primary transition-colors" title="Explore">
              <span className="material-symbols-outlined text-xl">explore</span>
            </Link>
            <Link to="/about" className="hover:text-primary transition-colors" title="Ecosystem">
              <span className="material-symbols-outlined text-xl">public</span>
            </Link>
            <Link to="/contact" className="hover:text-primary transition-colors" title="Support">
              <span className="material-symbols-outlined text-xl">support_agent</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
