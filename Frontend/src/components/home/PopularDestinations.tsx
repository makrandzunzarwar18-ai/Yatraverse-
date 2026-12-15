import React from 'react';
import { Link } from 'react-router-dom';
import { DESTINATIONS_DATA } from '../../data/destinationsData';

export const PopularDestinations: React.FC = () => {
  const featured = DESTINATIONS_DATA.filter(d => !d.is_hidden_gem).slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full" id="destinations">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="font-display-hero text-headline-xl text-on-surface font-bold tracking-tight">
            Popular Destinations
          </h2>
          <p className="font-body-md text-base text-on-surface-variant max-w-xl mt-2">
            Signature routes curated with balanced day pacing, authentic local culinary trails, and verified stay options.
          </p>
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-primary font-headline text-sm font-bold hover:underline self-start md:self-auto"
        >
          <span>View All 500+ Terrains</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </Link>
      </div>

      {/* Grid of 6 destination cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((dest) => (
          <div
            key={dest.id}
            className="group bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-outline-variant/20"
          >
            {/* Image banner */}
            <div className="relative h-64 overflow-hidden bg-surface-container">
              <img
                src={dest.hero_image}
                alt={dest.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-headline font-bold text-primary">
                {dest.state} • {dest.region}
              </div>
              <div className="absolute bottom-4 right-4 bg-on-background/75 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-headline text-on-primary font-semibold">
                {dest.recommended_duration_days} Days / {dest.recommended_duration_days - 1}N
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
              <div>
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className="font-headline text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    {dest.name}
                  </h3>
                  <span className="font-headline text-xs text-on-surface-variant">
                    From <span className="text-primary font-bold text-base">₹{dest.starting_budget_inr.toLocaleString('en-IN')}</span>
                  </span>
                </div>
                <p className="font-body-sm text-sm text-on-surface-variant line-clamp-2 mt-2 leading-relaxed">
                  {dest.description}
                </p>
              </div>

              {/* Bottom verification and CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-surface-container">
                <span className="inline-flex items-center gap-1 text-xs font-headline text-secondary font-semibold">
                  <span className="material-symbols-outlined text-sm text-primary">verified</span>
                  {dest.verified_guides_count} Local Guides
                </span>
                <Link
                  to={`/destinations/${dest.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-headline text-primary font-bold group-hover:translate-x-1 transition-transform"
                >
                  <span>Explore</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
