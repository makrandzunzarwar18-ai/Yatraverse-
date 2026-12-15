import React from 'react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-12 py-16 w-full space-y-12">
      
      {/* Header */}
      <div className="space-y-4 text-center">
        <h1 className="font-display-hero text-headline-xl lg:text-display-hero text-on-surface font-bold tracking-tight">
          About Yatraverse
        </h1>

        <p className="font-body-lg text-base lg:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          An integrated AI-powered travel architecture developed to solve travel fragmentation, empower rural tourism micro-economies, and bring transparency to holiday budgeting in India.
        </p>
      </div>

      {/* Problem statement card */}
      <div className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 space-y-4">
        <h2 className="font-headline text-headline-sm text-on-surface font-bold">
          The Problem We Are Solving
        </h2>
        <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
          Planning travel in India remains frustratingly disjointed across dozens of booking portals, review forums, and unverified blog posts. Travellers struggle to synthesize realistic day-by-day routes, balance multi-category INR budgets with safety buffers, and discover hidden cultural spots beyond commercial tourist hotspots.
        </p>
        <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
          Concurrently, small family-run homestays, native village guides, and regional handicraft artisans remain invisible on monopolized aggregators that demand punishing commission cuts.
        </p>
      </div>

      {/* Our Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/20 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-xl">psychology</span>
          </div>
          <h3 className="font-headline text-base font-bold text-on-surface">Algorithmic Precision</h3>
          <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
            By leveraging Google Gemini AI, we personalize every journey around physical stamina, personal dietary needs, and transparent spending caps.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/20 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-xl">handshake</span>
          </div>
          <h3 className="font-headline text-base font-bold text-on-surface">Direct Host Enrichment</h3>
          <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
            Connecting travelers directly with GI-certified master craftspeople and certified local guides so tourism spending directly uplifts destination communities.
          </p>
        </div>
      </div>

      {/* Responsible Tourism Notice */}
      <div className="p-8 rounded-3xl bg-surface-container-high/60 border border-outline-variant/20 space-y-3">
        <h3 className="font-headline text-sm font-bold text-on-surface uppercase tracking-wider flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl">eco</span>
          <span>Responsible Discovery Promise</span>
        </h3>
        <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
          Yatraverse aims to foster sustainable travel. We promote low-impact exploration, leave-no-trace outdoor ethics in alpine bugyals and rainforest living root bridges, and celebrate the cultural sovereignty of indigenous native communities.
        </p>
      </div>

      <div className="text-center pt-4">
        <Link
          to="/plan-a-trip"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-sm font-bold shadow-md hover:shadow-lg transition-all"
        >
          <span className="material-symbols-outlined text-lg">explore</span>
          <span>Experience the Trip Planner</span>
        </Link>
      </div>

    </div>
  );
};
