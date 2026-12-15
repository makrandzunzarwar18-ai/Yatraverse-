import React from 'react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-12 py-16 w-full space-y-8">
      <div className="space-y-2">
        <span className="font-headline text-xs text-primary font-bold uppercase tracking-wider">
          Legal & Transparency
        </span>
        <h1 className="font-display-hero text-headline-xl text-on-surface font-bold">
          Privacy Policy
        </h1>
        <p className="font-body-sm text-xs text-on-surface-variant">Last updated: October 2026</p>
      </div>

      <div className="p-8 rounded-3xl bg-surface-container-lowest border border-outline-variant/20 space-y-6 text-sm text-on-surface-variant font-body-md leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-headline text-base text-on-surface font-bold">1. Information Collection</h2>
          <p>
            Yatraverse collects travel preferences, target budget amounts, dates, and optional custom wishes provided during itinerary planning. We also collect business listing application details when submitted by hosts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-base text-on-surface font-bold">2. Use of Information</h2>
          <p>
            Data provided is used solely to generate personalized day-by-day travel routes, estimate itemized INR budget allocations, and connect travelers with verified indigenous local tourism partners.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-base text-on-surface font-bold">3. AI Provider Processing</h2>
          <p>
            Trip planning parameters are processed via the Google Gemini API to structure intelligent itineraries. No personal payment credentials or sensitive identification documents are processed or stored on our servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-base text-on-surface font-bold">4. Guest Mode & Storage</h2>
          <p>
            Guest user sessions are retained within local browser storage on your device. You may clear your browser cache or remove saved trips at any time.
          </p>
        </section>
      </div>
    </div>
  );
};
