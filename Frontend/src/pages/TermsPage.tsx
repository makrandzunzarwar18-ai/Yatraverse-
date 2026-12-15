import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-12 py-16 w-full space-y-8">
      <div className="space-y-2">
        <span className="font-headline text-xs text-primary font-bold uppercase tracking-wider">
          Legal & Transparency
        </span>
        <h1 className="font-display-hero text-headline-xl text-on-surface font-bold">
          Terms of Service
        </h1>
        <p className="font-body-sm text-xs text-on-surface-variant">Last updated: October 2026</p>
      </div>

      <div className="p-8 rounded-3xl bg-surface-container-lowest border border-outline-variant/20 space-y-6 text-sm text-on-surface-variant font-body-md leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-headline text-base text-on-surface font-bold">1. Travel Estimates Disclaimer</h2>
          <p>
            All itineraries, timings, road transit buffers, and INR budget projections are algorithmic approximations provided for general planning purposes. They do not constitute guaranteed commercial quotes or live hotel inventory availability.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-base text-on-surface font-bold">2. Explicit Scope: No Financial Transactions</h2>
          <p>
            Yatraverse is an informational planning platform. We do not process payments, collect banking card details, issue flight tickets, or operate payment gateway checkouts. All transactions with third-party homestays, licensed boatmen, or adventure providers are handled directly with respective independent hosts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-base text-on-surface font-bold">3. Safety & Local Advisory</h2>
          <p>
            Travelers must exercise due diligence, observe regional ecological guidelines, respect religious sanctuary rules, and obtain necessary permits (such as Inner Line Permits in protected border regions) prior to departure.
          </p>
        </section>
      </div>
    </div>
  );
};
