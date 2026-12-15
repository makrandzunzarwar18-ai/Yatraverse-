import React from 'react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: 'neurology',
      title: 'AI-Powered Personalization',
      desc: 'Every day is calculated around your specific stamina, waking habits, dietary needs, and scenic passions—no generic cookie-cutter templates.'
    },
    {
      icon: 'currency_rupee',
      title: 'Budget-Aware Precision',
      desc: 'Specify an INR target. Our algorithm recommends verified homestays and rail/road itineraries that keep you comfortably under limit.'
    },
    {
      icon: 'calendar_month',
      title: 'Day-Wise Travel Flow',
      desc: 'Synchronized hourly breakdowns with realistic buffer times for mountain switchbacks, monsoon detours, and authentic chai breaks.'
    },
    {
      icon: 'storefront',
      title: 'Direct Local Discovery',
      desc: 'Connect directly with rural homestay elders, regional boatmen, and indigenous nature experts with zero middleman markups.'
    },
    {
      icon: 'edit_road',
      title: 'Flexible On-The-Fly Edits',
      desc: 'Flight delayed or want to linger in a hillside tea cafe for two more hours? Rebalance your remaining days with a single tap.'
    },
    {
      icon: 'verified_user',
      title: 'Verified Safety Insights',
      desc: 'Local weather hazard alerts, road condition advisories, solo traveler ratings, and helpline references for every district.'
    }
  ];

  return (
    <section className="w-full bg-surface-container-lowest py-20 border-y border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="font-display-hero text-headline-xl text-on-surface font-bold tracking-tight">
            Why Choose Yatraverse?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl bg-surface-container-low flex flex-col items-start space-y-4 hover:shadow-md transition-shadow border border-outline-variant/10"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">{f.icon}</span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface font-bold">
                {f.title}
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
