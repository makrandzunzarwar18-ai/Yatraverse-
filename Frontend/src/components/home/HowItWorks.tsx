import React from 'react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Tell Us Your Preferences',
      desc: 'Input your target budget in INR, dates, companions, and vibe—whether you crave deep silence, culinary strolls, or rugged summit trekking.',
      badge: '100% Adaptive Inputs',
      icon: 'tune',
      badgeBg: 'bg-primary-fixed text-on-primary-fixed'
    },
    {
      num: '02',
      title: 'AI Synthesizes Route',
      desc: 'Our Gemini AI model analyzes road transit times, optimal sunlight windows, hidden crowds, and local festival calendars to build daily flow.',
      badge: 'Smart Route Optimization',
      icon: 'hub',
      badgeBg: 'bg-secondary-fixed text-on-secondary-fixed'
    },
    {
      num: '03',
      title: 'Review Budget Breakdown',
      desc: 'No vague costs. Receive itemized INR projections for stays, local state transport, permits, dining, and emergency buffers.',
      badge: 'Zero Hidden Upcharges',
      icon: 'account_balance_wallet',
      badgeBg: 'bg-tertiary-fixed text-on-tertiary-fixed'
    },
    {
      num: '04',
      title: 'Experience Local Magic',
      desc: 'Access your digital pass offline. Connect with verified native guides, family homestay hosts, and curated artisan co-operatives.',
      badge: 'Native Host Verified',
      icon: 'verified',
      badgeBg: 'bg-primary text-on-primary'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <h2 className="font-display-hero text-headline-xl text-on-surface font-bold tracking-tight">
          How Yatraverse Works
        </h2>
        <p className="font-body-md text-base text-on-surface-variant">
          From a vague idea to your boarding pass: our algorithmic planning engine crafts intelligent journeys in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s) => (
          <div
            key={s.num}
            className="relative flex flex-col items-start bg-surface-container-lowest p-7 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-outline-variant/20"
          >
            <div className={`w-14 h-14 rounded-2xl ${s.badgeBg} flex items-center justify-center font-headline text-headline-md font-bold mb-6 shadow-inner`}>
              {s.num}
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface mb-2 font-bold">
              {s.title}
            </h3>
            <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed flex-1">
              {s.desc}
            </p>
            <div className="mt-6 pt-4 border-t border-surface-container w-full flex items-center gap-2 text-xs font-headline text-primary font-semibold">
              <span className="material-symbols-outlined text-base">{s.icon}</span>
              <span>{s.badge}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
