import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Itinerary } from '../types/itinerary';
import { itineraryService } from '../services/itineraryService';
import { SAMPLE_GOA_ITINERARY } from '../data/mockItineraries';

export const ItineraryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [activeDayTab, setActiveDayTab] = useState(1);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      if (id) {
        const found = await itineraryService.getItineraryById(id);
        setItinerary(found || SAMPLE_GOA_ITINERARY);
      } else {
        setItinerary(SAMPLE_GOA_ITINERARY);
      }
      setLoading(false);
    }
    loadData();
  }, [id]);

  const handleSaveTrip = () => {
    if (itinerary) {
      itineraryService.saveTrip(itinerary);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading || !itinerary) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-surface-container border-t-primary animate-spin"></div>
      </div>
    );
  }

  const budget = itinerary.budget;

  return (
    <div className="flex flex-col w-full bg-background pb-28">
      


      {/* Hero Header Area */}
      <section className="relative w-full bg-surface-container-low px-6 lg:px-12 pt-10 pb-14 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/plan-a-trip"
              className="no-print inline-flex items-center gap-1.5 text-xs font-headline text-primary font-bold hover:underline"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span>Back to Trip Builder</span>
            </Link>

            {/* Actions Bar */}
            <div className="no-print flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-headline text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">print</span>
                <span>Print / PDF</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-headline text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">share</span>
                <span>{copiedSuccess ? 'Link Copied!' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={handleSaveTrip}
                className="px-5 py-2 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">bookmark</span>
                <span>{saveSuccess ? 'Saved to My Trips!' : 'Save Trip'}</span>
              </button>
            </div>
          </div>

          <div className="max-w-4xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-headline font-bold">
              <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed">
                {itinerary.destination}
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface">
                {itinerary.duration_days} {itinerary.duration_days === 1 ? 'Day' : 'Days'} / {Math.max(0, itinerary.duration_days - 1)} {Math.max(0, itinerary.duration_days - 1) === 1 ? 'Night' : 'Nights'}
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface">
                {itinerary.traveller_count} {itinerary.traveller_count === 1 ? 'Traveler' : 'Travelers'} ({itinerary.traveller_type}
                {itinerary.adults_count !== undefined ? ` • ${itinerary.adults_count} Adults${(itinerary.children_count || 0) > 0 ? `, ${itinerary.children_count} Kids` : ''}${(itinerary.infants_count || 0) > 0 ? `, ${itinerary.infants_count} Inf` : ''}` : ''})
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface capitalize">
                {itinerary.travel_style} Spending Tier
              </span>
            </div>

            <h1 className="font-display-hero text-headline-lg lg:text-headline-xl text-on-surface font-bold tracking-tight">
              {itinerary.title}
            </h1>

            <p className="font-body-lg text-base text-on-surface-variant leading-relaxed">
              {itinerary.trip_summary}
            </p>
          </div>

        </div>
      </section>

      {/* Main Grid: 8 Col Schedule & Recommendations + 4 Col Budget Breakdown */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Day Switcher Tabs */}
            <div data-lenis-prevent className="bg-surface-container-lowest p-2 rounded-2xl shadow-sm border border-outline-variant/20 flex items-center gap-2 overflow-x-auto scrollbar-none no-print">
              {itinerary.days.map(d => (
                <button
                  key={d.day_number}
                  type="button"
                  onClick={() => setActiveDayTab(d.day_number)}
                  className={`px-4 py-2.5 rounded-xl font-headline text-xs sm:text-sm font-bold shrink-0 transition-all ${
                    activeDayTab === d.day_number
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  Day {d.day_number}
                </button>
              ))}
            </div>

            {/* Day Schedule Cards */}
            {itinerary.days.map(day => {
              const isSelectedDay = activeDayTab === day.day_number;
              return (
                <section
                  key={day.day_number}
                  className={`bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6 ${
                    isSelectedDay ? 'block' : 'hidden print:block'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-surface-container gap-2">
                    <div>
                      <span className="font-headline text-xs text-primary font-bold uppercase tracking-wider block">
                        Day 0{day.day_number}
                      </span>
                      <h2 className="font-headline text-headline-sm text-on-surface font-bold">
                        {day.theme}
                      </h2>
                    </div>
                    <span className="font-headline text-xs text-on-surface-variant font-semibold flex items-center gap-1.5 flex-wrap">
                      <span>Est. Daily Spend (Entire Group):</span>
                      <strong className="text-on-surface">₹{day.day_budget_inr.toLocaleString('en-IN')}</strong>
                    </span>
                  </div>

                  {day.transit_tips && (
                    <div className="p-3.5 rounded-2xl bg-surface-container-low flex items-center gap-2 text-xs font-body-sm text-secondary">
                      <span className="material-symbols-outlined text-base text-primary">directions_bus</span>
                      <span>{day.transit_tips}</span>
                    </div>
                  )}

                  {/* Morning, Afternoon, Evening Activity Flow */}
                  <div className="space-y-4">
                    {day.activities.map((act, aIdx) => (
                      <div
                        key={aIdx}
                        className="p-5 rounded-2xl bg-surface-container-low flex flex-col md:flex-row md:items-start justify-between gap-4 border border-outline-variant/10"
                      >
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high font-headline text-xs font-bold text-primary uppercase">
                              {act.time_slot}
                            </span>
                            {act.is_verified ? (
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 font-headline text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[13px]">verified</span>
                                Verified
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 font-headline text-[11px] font-bold text-amber-800 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[13px]">explore</span>
                                Suggested
                              </span>
                            )}
                            {act.is_hidden_gem && (
                              <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed font-headline text-xs font-bold text-on-tertiary-fixed flex items-center gap-1">
                                <span className="material-symbols-outlined text-xs">auto_awesome</span>
                                Secret Spot
                              </span>
                            )}
                          </div>
                          <h4 className="font-headline text-base text-on-surface font-bold">
                            {act.title}
                          </h4>
                          <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                            {act.description}
                          </p>
                          <div className="flex items-center gap-1 text-xs font-headline text-secondary">
                            <span className="material-symbols-outlined text-sm text-primary">place</span>
                            <span>{act.location}</span>
                          </div>
                        </div>

                        <div className="shrink-0 text-left md:text-right font-headline text-xs space-y-1">
                          <span className="block text-primary font-bold text-sm">
                            {act.estimated_cost_inr === 0 ? 'Free Activity' : `₹${act.estimated_cost_inr.toLocaleString('en-IN')}`}
                          </span>
                          <span className="block text-on-surface-variant font-normal">
                            ~{act.duration_hours} hrs
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                </section>
              );
            })}

            {/* Recommended Stays Section */}
            <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface font-bold">
                  Recommended Stays & Homestays
                </h3>
                <p className="font-body-sm text-xs text-on-surface-variant mt-1">
                  Verified community homestays and boutique lodgings supporting native hosts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {itinerary.stays.map((stay, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-surface-container-low flex flex-col justify-between border border-outline-variant/20 space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-headline font-bold">
                          {stay.type}
                        </span>
                        <span className="font-headline text-xs font-bold text-primary">★ {stay.rating}</span>
                      </div>
                      <h4 className="font-headline text-sm font-bold text-on-surface">{stay.name}</h4>
                      <p className="font-body-sm text-xs text-on-surface-variant">{stay.location}</p>
                    </div>
                    <div className="pt-2 border-t border-surface-container flex justify-between items-center text-xs font-headline">
                      <span className="text-primary font-bold text-sm">₹{stay.price_per_night_inr.toLocaleString('en-IN')} / night</span>
                      <span className="text-secondary font-semibold">Verified Host</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Regional Gastronomy Trail */}
            <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-2xl">restaurant</span>
                <h3 className="font-headline text-headline-sm text-on-surface font-bold">
                  Regional Food Trail
                </h3>
              </div>

              <div className="space-y-3">
                {itinerary.food_trails.map((f, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-headline text-sm font-bold text-on-surface">{f.dish_name}</span>
                        {f.is_vegetarian ? (
                          <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-[10px] font-bold">VEG</span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold">NON-VEG</span>
                        )}
                      </div>
                      <p className="font-body-sm text-xs text-on-surface-variant">{f.description}</p>
                      <p className="font-headline text-xs text-secondary font-semibold">Spot: {f.location_or_joint}</p>
                    </div>
                    <span className="font-headline text-xs font-bold text-primary shrink-0">
                      ~₹{Math.round(f.approx_cost_inr)}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Practical Travel Tips */}
            <section className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/20 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-xl">lightbulb</span>
                <h3 className="font-headline text-sm font-bold text-on-surface">Practical Field Notes & Advice</h3>
              </div>
              <ul className="space-y-2">
                {itinerary.practical_tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs font-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm text-primary shrink-0 mt-0.5">check</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

          </div>

          {/* Right Column: Sticky Budget Breakdown Card (4 Cols) */}
          <aside className="lg:col-span-4 sticky top-24 space-y-6">
            
            {/* Transparent INR Budget Breakdown */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 lg:p-7 shadow-md border border-outline-variant/20 space-y-6">
              
              <div className="pb-4 border-b border-surface-container">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-headline text-xs text-on-surface-variant uppercase tracking-wider block font-bold">
                    Estimated Total Group Budget
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed/60 text-on-primary-fixed text-[11px] font-headline font-bold">
                    Entire Group
                  </span>
                </div>
                <div className="flex items-baseline justify-between mt-1.5">
                  <p className="font-headline text-headline-lg text-primary font-bold">
                    ₹{budget.total_estimated_inr.toLocaleString('en-IN')}
                  </p>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-headline font-bold ${
                    budget.status === 'under_budget' ? 'bg-green-100 text-green-800' : 'bg-surface-container text-on-surface'
                  }`}>
                    {budget.status === 'under_budget' ? 'Under Target Budget' : 'Within Reasonable Limit'}
                  </span>
                </div>
                <p className="font-body-sm text-xs text-on-surface-variant mt-1">
                  Target: ₹{budget.target_budget_inr.toLocaleString('en-IN')} (₹{Math.abs(budget.variance_inr).toLocaleString('en-IN')} {budget.variance_inr <= 0 ? 'cushion remaining' : 'above target'})
                </p>
                {itinerary.traveller_count > 0 && (
                  <div className="mt-2 pt-2 border-t border-surface-container flex items-center justify-between text-xs font-headline">
                    <span className="text-secondary font-semibold">Approx. per person:</span>
                    <span className="text-primary font-bold">
                      ₹{Math.round(budget.total_estimated_inr / itinerary.traveller_count).toLocaleString('en-IN')}
                      <span className="font-normal text-[11px] text-on-surface-variant ml-1">
                        ({itinerary.traveller_count} {itinerary.traveller_count === 1 ? 'traveller' : 'travellers'})
                      </span>
                    </span>
                  </div>
                )}
              </div>

              {/* Itemized Categories */}
              <div className="space-y-3 font-headline text-xs">
                
                {/* Stay */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-primary">hotel</span>
                      Accommodation ({Math.max(0, itinerary.duration_days - 1)}N for group)
                    </span>
                    <span className="text-on-surface font-bold">₹{budget.accommodation_inr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary h-full" style={{ width: `${(budget.accommodation_inr / budget.total_estimated_inr) * 100}%` }}></div>
                  </div>
                </div>

                {/* Food */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-primary">restaurant</span>
                      Food & Dining (all travellers)
                    </span>
                    <span className="text-on-surface font-bold">₹{budget.food_inr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary-container h-full" style={{ width: `${(budget.food_inr / budget.total_estimated_inr) * 100}%` }}></div>
                  </div>
                </div>

                {/* Local Transit */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-primary">directions_car</span>
                      Local Transport (shared cab/vehicle)
                    </span>
                    <span className="text-on-surface font-bold">₹{budget.local_transport_inr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full" style={{ width: `${(budget.local_transport_inr / budget.total_estimated_inr) * 100}%` }}></div>
                  </div>
                </div>

                {/* Activities */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-primary">confirmation_number</span>
                      Activities & Entry Fees (group tickets)
                    </span>
                    <span className="text-on-surface font-bold">₹{budget.activities_and_entries_inr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                    <div className="bg-tertiary h-full" style={{ width: `${(budget.activities_and_entries_inr / budget.total_estimated_inr) * 100}%` }}></div>
                  </div>
                </div>

                {/* Contingency 10% */}
                <div className="space-y-1 pt-1">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-primary">savings</span>
                      Contingency Buffer (10%)
                    </span>
                    <span className="text-primary font-bold">₹{budget.contingency_buffer_inr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary-fixed-dim h-full" style={{ width: `${(budget.contingency_buffer_inr / budget.total_estimated_inr) * 100}%` }}></div>
                  </div>
                </div>

              </div>

              {/* Intercity disclosure */}
              <div className="p-3.5 rounded-2xl bg-surface-container-low text-[11px] font-body-sm text-on-surface-variant leading-relaxed">
                <strong>Intercity Travel:</strong> {budget.intercity_included ? `Included (~₹${budget.intercity_travel_inr})` : 'Excluded. Flight/intercity train costs depend on your home departure city.'}
              </div>

              <div className="pt-2 no-print space-y-2">
                <Link
                  to={`/plan-a-trip?dest=${encodeURIComponent(itinerary.destination)}&budget=${budget.target_budget_inr}&days=${itinerary.duration_days}`}
                  className="w-full py-3.5 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm text-center"
                >
                  <span className="material-symbols-outlined text-base">tune</span>
                  <span>Edit Preferences & Regenerate</span>
                </Link>
              </div>

            </div>

            {/* Route Waypoints Mini View */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-xl">route</span>
                <h4 className="font-headline text-sm font-bold text-on-surface">Route Waypoints</h4>
              </div>

              <div className="space-y-3 relative pl-4 border-l-2 border-primary-fixed ml-2 font-headline text-xs">
                {itinerary.route_stops.map((stop, sIdx) => (
                  <div key={sIdx} className="relative group">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary absolute -left-[21px] top-1"></div>
                    <p className="font-bold text-on-surface">{stop.name}</p>
                    {stop.distance_from_prev_km ? (
                      <p className="text-[11px] text-on-surface-variant font-normal">
                        +{stop.distance_from_prev_km} km ({stop.travel_time_mins} mins)
                      </p>
                    ) : (
                      <p className="text-[11px] text-secondary font-semibold">Starting Hub</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </aside>

        </div>
      </div>

    </div>
  );
};
