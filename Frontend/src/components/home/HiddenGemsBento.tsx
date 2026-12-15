import React from 'react';
import { Link } from 'react-router-dom';
import { DESTINATIONS_DATA } from '../../data/destinationsData';

export const HiddenGemsBento: React.FC = () => {
  const ziro = DESTINATIONS_DATA.find(d => d.slug === 'ziro-valley')!;
  const chopta = DESTINATIONS_DATA.find(d => d.slug === 'chopta')!;
  const majuli = DESTINATIONS_DATA.find(d => d.slug === 'majuli')!;
  const gandikota = DESTINATIONS_DATA.find(d => d.slug === 'gandikota')!;

  return (
    <section className="w-full bg-surface-container-low py-20 relative overflow-hidden" id="hidden-gems">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-display-hero text-headline-xl text-on-surface font-bold tracking-tight">
              Discover Hidden Gems
            </h2>
            <p className="font-body-md text-base text-on-surface-variant max-w-xl mt-2">
              Venture beyond mass tourist corridors. Uncover sovereign valleys, river island monasteries, and deep canyon architectures.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Gem 1: Ziro Valley (Large 7-Col Feature) */}
          <div className="md:col-span-7 bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-outline-variant/20">
            <div className="relative h-72 md:h-80 overflow-hidden bg-surface-container">
              <img
                src={ziro.hero_image}
                alt="Ziro Valley"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-inverse-surface/80 text-inverse-on-surface backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-headline font-semibold">
                Arunachal Pradesh • UNESCO Tentative
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-headline text-headline-lg text-on-surface font-bold">
                  {ziro.name}
                </h3>
                <span className="text-primary font-headline text-headline-sm font-bold">
                  ₹{ziro.starting_budget_inr.toLocaleString('en-IN')} / person
                </span>
              </div>

              <p className="font-body-md text-sm text-on-surface-variant mb-6 leading-relaxed">
                {ziro.description}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 text-xs font-headline text-secondary mb-6">
                <span className="px-3 py-1 rounded-lg bg-surface-container font-medium">Apatani Homestays</span>
                <span className="px-3 py-1 rounded-lg bg-surface-container font-medium">Talle Valley Wildlife</span>
                <span className="px-3 py-1 rounded-lg bg-surface-container font-medium">Zero-waste Rice-Fish Fields</span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-surface-container">
                <Link
                  to={`/destinations/${ziro.slug}`}
                  className="inline-flex items-center gap-2 text-primary font-headline text-sm font-bold hover:underline"
                >
                  <span>Explore Destination Guide</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
                <Link
                  to={`/plan-a-trip?dest=Ziro+Valley&budget=22000&days=5`}
                  className="px-5 py-2 rounded-full bg-primary text-on-primary font-headline text-xs font-bold shadow-sm hover:bg-primary-container transition-all"
                >
                  Plan Trip
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Stacked Gems (5-Col) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            
            {/* Gem 2: Chopta */}
            <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between border border-outline-variant/20">
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
                  <img src={chopta.hero_image} alt={chopta.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-headline text-primary font-bold uppercase tracking-wider">
                    {chopta.state}
                  </span>
                  <h4 className="font-headline text-headline-sm text-on-surface font-bold">
                    {chopta.name}
                  </h4>
                  <p className="font-body-sm text-xs text-on-surface-variant line-clamp-1">
                    The Mini Switzerland of India • Tungnath 12,000 ft Trail
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-surface-container">
                <span className="font-headline text-xs text-on-surface-variant">
                  Avg Budget: <strong className="text-on-surface font-bold">₹{chopta.starting_budget_inr.toLocaleString('en-IN')}</strong>
                </span>
                <Link
                  to={`/destinations/${chopta.slug}`}
                  className="text-primary font-headline text-xs font-bold hover:underline flex items-center gap-1"
                >
                  Details <span className="material-symbols-outlined text-sm">chevron_right</span>
                </Link>
              </div>
            </div>

            {/* Gem 3: Majuli */}
            <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between border border-outline-variant/20">
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
                  <img src={majuli.hero_image} alt={majuli.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-headline text-primary font-bold uppercase tracking-wider">
                    {majuli.state}
                  </span>
                  <h4 className="font-headline text-headline-sm text-on-surface font-bold">
                    {majuli.name}
                  </h4>
                  <p className="font-body-sm text-xs text-on-surface-variant line-clamp-1">
                    World's largest river island • Neo-Vaishnavite Satras
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-surface-container">
                <span className="font-headline text-xs text-on-surface-variant">
                  Avg Budget: <strong className="text-on-surface font-bold">₹{majuli.starting_budget_inr.toLocaleString('en-IN')}</strong>
                </span>
                <Link
                  to={`/destinations/${majuli.slug}`}
                  className="text-primary font-headline text-xs font-bold hover:underline flex items-center gap-1"
                >
                  Details <span className="material-symbols-outlined text-sm">chevron_right</span>
                </Link>
              </div>
            </div>

            {/* Gem 4: Gandikota */}
            <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between border border-outline-variant/20">
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
                  <img src={gandikota.hero_image} alt={gandikota.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-headline text-primary font-bold uppercase tracking-wider">
                    {gandikota.state}
                  </span>
                  <h4 className="font-headline text-headline-sm text-on-surface font-bold">
                    {gandikota.name}
                  </h4>
                  <p className="font-body-sm text-xs text-on-surface-variant line-clamp-1">
                    The Grand Canyon of India • 13th-century Fort
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-surface-container">
                <span className="font-headline text-xs text-on-surface-variant">
                  Avg Budget: <strong className="text-on-surface font-bold">₹{gandikota.starting_budget_inr.toLocaleString('en-IN')}</strong>
                </span>
                <Link
                  to={`/destinations/${gandikota.slug}`}
                  className="text-primary font-headline text-xs font-bold hover:underline flex items-center gap-1"
                >
                  Details <span className="material-symbols-outlined text-sm">chevron_right</span>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
