import React from 'react';
import { Link } from 'react-router-dom';

export const FinalCta: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full">
      <div className="bg-primary rounded-3xl p-10 lg:p-16 text-on-primary text-center relative overflow-hidden shadow-2xl">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary-fixed/20 blur-3xl transform-gpu pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-tertiary-fixed/20 blur-3xl transform-gpu pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <h2 className="font-display-hero text-headline-xl lg:text-display-hero text-on-primary font-bold leading-tight">
            Your Journey Deserves a Better Plan.
          </h2>

          <p className="font-body-lg text-base lg:text-lg text-on-primary/90 max-w-2xl mx-auto leading-relaxed">
            Say goodbye to thirty open browser tabs, disorganized bookmarks, and confusing quote inquiries. Let Yatraverse curate your dream Indian journey right now.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/plan-a-trip"
              className="inline-flex items-center gap-2 bg-on-primary text-primary font-headline text-sm lg:text-base font-bold px-8 py-4 rounded-full shadow-lg hover:bg-surface-container transition-all"
            >
              <span className="material-symbols-outlined text-xl">map</span>
              <span>Plan Your Trip</span>
            </Link>
            <Link
              to="/explore?filter=gems"
              className="inline-flex items-center gap-2 bg-primary-container text-on-primary font-headline text-sm lg:text-base font-bold px-8 py-4 rounded-full hover:bg-primary-container/80 transition-all border border-on-primary/20"
            >
              <span className="material-symbols-outlined text-xl">auto_awesome</span>
              <span>Explore Hidden Gems</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
