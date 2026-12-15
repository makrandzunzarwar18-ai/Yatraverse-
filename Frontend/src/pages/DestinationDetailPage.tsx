import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { destinationService } from '../services/destinationService';
import { Destination } from '../types/destination';

export const DestinationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [destination, setDestination] = useState<Destination | null>(() => {
    return DESTINATIONS_DATA.find(d => d.slug.toLowerCase() === slug?.toLowerCase()) || null;
  });
  const [loading, setLoading] = useState(!destination);
  const [error, setError] = useState<string | null>(null);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let isMounted = true;
    const loadDestination = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await destinationService.fetchDestinationBySlug(slug);
        if (isMounted) {
          if (res.destination) {
            setDestination(res.destination);
            setIsLive(res.isLive);
          } else {
            setError(res.error || 'Destination not found');
          }
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err?.message || 'Error loading destination');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadDestination();
    return () => { isMounted = false; };
  }, [slug]);

  if (loading && !destination) {
    return (
      <div className="flex flex-col w-full bg-background pb-24">
        <div className="w-full h-[450px] lg:h-[520px] bg-surface-container animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="h-40 bg-surface-container rounded-3xl animate-pulse"></div>
              <div className="h-64 bg-surface-container rounded-3xl animate-pulse"></div>
            </div>
            <div className="lg:col-span-4">
              <div className="h-80 bg-surface-container rounded-3xl animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto text-primary">
          <span className="material-symbols-outlined text-3xl">location_off</span>
        </div>
        <h2 className="font-headline text-headline-md text-on-surface font-bold">Destination Not Found</h2>
        <p className="font-body-md text-sm text-on-surface-variant">
          We could not locate this destination in our catalog.
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-headline text-sm font-bold shadow-sm hover:bg-primary-container transition-all"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          <span>Back to Explore Hub</span>
        </Link>
      </div>
    );
  }

  const related = DESTINATIONS_DATA
    .filter(d => d.id !== destination.id && (d.region === destination.region || d.is_hidden_gem === destination.is_hidden_gem))
    .slice(0, 3);

  const handlePlanTrip = () => {
    navigate(`/plan-a-trip?dest=${encodeURIComponent(destination.name)}&budget=${destination.starting_budget_inr}&days=${destination.recommended_duration_days}`);
  };

  return (
    <div className="flex flex-col w-full bg-background pb-24">
      
      {/* Hero Banner */}
      <div className="relative w-full h-[450px] lg:h-[520px] overflow-hidden bg-surface-container">
        <img
          src={destination.hero_image}
          alt={destination.name}
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/40 to-transparent"></div>

        <div className="absolute bottom-10 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-12 text-on-primary">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-headline text-xs font-bold uppercase tracking-wider">
              {destination.state} • {destination.region} India
            </span>
            {destination.is_hidden_gem && (
              <span className="px-3.5 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-headline text-xs font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">auto_awesome</span>
                Hidden Gem
              </span>
            )}
            <span className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest/20 backdrop-blur-md text-on-primary font-headline text-xs font-semibold">
              Best Season: {destination.best_season}
            </span>
          </div>

          <h1 className="font-display-hero text-headline-xl lg:text-display-hero text-on-primary font-bold tracking-tight">
            {destination.name}
          </h1>
          <p className="font-body-lg text-base lg:text-lg text-on-primary/90 max-w-3xl mt-2 leading-relaxed">
            {destination.tagline}
          </p>
        </div>
      </div>

      {/* Main Content Container (8 Col Content + 4 Col Sticky Booking/Planning Card) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Overview */}
            <section className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-4">
              <h2 className="font-headline text-headline-sm text-on-surface font-bold">
                About {destination.name}
              </h2>
              <p className="font-body-lg text-base text-on-surface-variant leading-relaxed">
                {destination.description}
              </p>

              {/* Highlights Chips */}
              <div className="pt-4 border-t border-surface-container">
                <h3 className="font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-3">
                  Key Highlights
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {destination.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface font-headline text-xs font-semibold flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Attractions */}
            <section className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-headline text-headline-sm text-on-surface font-bold">
                    Signature Attractions
                  </h2>
                  <p className="font-body-sm text-sm text-on-surface-variant mt-1">
                    Carefully paced stops with verified historical notes.
                  </p>
                </div>
                <span className="material-symbols-outlined text-primary text-2xl">account_balance</span>
              </div>

              <div className="space-y-4">
                {destination.must_visit_attractions.map((att, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="font-headline text-base text-on-surface font-bold">{att.name}</h4>
                      <p className="font-body-sm text-xs text-on-surface-variant">{att.description}</p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0 text-right">
                      <span className="font-headline text-xs font-bold text-primary">
                        {att.entry_fee_inr === 0 ? 'Free Entry' : `₹${att.entry_fee_inr} fee`}
                      </span>
                      <span className="font-body-sm text-xs text-on-surface-variant">
                        {att.recommended_time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Local Gastronomy & Hidden Spots */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Food */}
              <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 space-y-4">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-xl">restaurant</span>
                  <h3 className="font-headline text-headline-sm text-on-surface font-bold">Regional Food Trail</h3>
                </div>
                <ul className="space-y-2.5">
                  {destination.local_food_highlights.map((dish, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs font-body-sm text-on-surface">
                      <span className="material-symbols-outlined text-sm text-primary shrink-0 mt-0.5">dinner_dining</span>
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hidden Spots */}
              <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 space-y-4">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-xl">explore_nearby</span>
                  <h3 className="font-headline text-headline-sm text-on-surface font-bold">Secret Spots</h3>
                </div>
                <ul className="space-y-2.5">
                  {destination.hidden_spots.map((spot, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs font-body-sm text-on-surface">
                      <span className="material-symbols-outlined text-sm text-tertiary-container shrink-0 mt-0.5">auto_awesome</span>
                      <span>{spot}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Local Culture Respect Note */}
            <div className="p-6 rounded-2xl bg-surface-container-high/60 flex items-start gap-3 border border-outline-variant/20">
              <span className="material-symbols-outlined text-primary text-2xl shrink-0">info</span>
              <div>
                <h4 className="font-headline text-sm text-on-surface font-bold">Responsible Travel Note</h4>
                <p className="font-body-sm text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {destination.local_culture_note}
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Action & Planning Card (4 Cols) */}
          <aside className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="bg-surface-container-lowest rounded-3xl p-6 lg:p-7 shadow-md border border-outline-variant/20 space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-surface-container">
                <div>
                  <span className="font-headline text-xs text-on-surface-variant uppercase tracking-wider block">
                    Indicative Budget
                  </span>
                  <p className="font-headline text-headline-md text-primary font-bold mt-1">
                    ₹{destination.starting_budget_inr.toLocaleString('en-IN')}
                    <span className="font-body-sm text-xs text-on-surface-variant font-normal"> / person</span>
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-headline text-xs font-bold">
                  ★ {destination.rating}
                </span>
              </div>

              {/* Trip stats attributes */}
              <div className="space-y-3 font-headline text-xs">
                <div className="flex justify-between items-center p-3 rounded-xl bg-surface-container-low">
                  <span className="text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-primary">calendar_today</span>
                    Duration
                  </span>
                  <span className="text-on-surface font-bold">{destination.recommended_duration_days} Days / {destination.recommended_duration_days - 1} Nights</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-xl bg-surface-container-low">
                  <span className="text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-primary">badge</span>
                    Verified Guides
                  </span>
                  <span className="text-on-surface font-bold">{destination.verified_guides_count} Native Guides</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-xl bg-surface-container-low">
                  <span className="text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-primary">wb_sunny</span>
                    Optimal Window
                  </span>
                  <span className="text-on-surface font-bold">{destination.best_season}</span>
                </div>
              </div>

              {/* Primary Action Button */}
              <button
                type="button"
                onClick={handlePlanTrip}
                className="w-full py-4 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">map</span>
                <span>Plan Trip to {destination.name}</span>
              </button>

              <Link
                to="/itinerary/itin-goa-5d"
                className="w-full py-3 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-headline text-xs font-bold transition-colors flex items-center justify-center gap-2 text-center"
              >
                <span>View Sample Generated Plan</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>

              <p className="font-body-sm text-xs text-on-surface-variant text-center leading-relaxed">
                No credit card or registration required to generate your draft itinerary.
              </p>
            </div>

            {/* Related Destinations */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 space-y-4">
              <h4 className="font-headline text-sm text-on-surface font-bold">Similar Terrains</h4>
              <div className="space-y-3">
                {related.map(r => (
                  <Link
                    key={r.id}
                    to={`/destinations/${r.slug}`}
                    className="flex items-center gap-3 p-2 rounded-2xl hover:bg-surface-container-low transition-colors group"
                  >
                    <img src={r.hero_image} alt={r.name} loading="lazy" decoding="async" className="w-12 h-12 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-headline text-xs font-bold text-on-surface group-hover:text-primary truncate">{r.name}</p>
                      <p className="font-body-sm text-xs text-on-surface-variant">From ₹{r.starting_budget_inr.toLocaleString('en-IN')}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </aside>

        </div>
      </div>

    </div>
  );
};
