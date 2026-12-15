import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { destinationService } from '../services/destinationService';
import { Destination } from '../types/destination';

export const ExplorePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRegion = searchParams.get('region') || 'all';
  const initialGemOnly = searchParams.get('filter') === 'gems';

  const [destinations, setDestinations] = useState<Destination[]>(DESTINATIONS_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLive, setIsLive] = useState(false);

  const [keyword, setKeyword] = useState('');
  const [selectedRegion, setSelectedRegion] = useState(initialRegion);
  const [budgetCap, setBudgetCap] = useState(60000);
  const [activeCategory, setActiveCategory] = useState('all');
  const [hiddenGemsOnly, setHiddenGemsOnly] = useState(initialGemOnly);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [selectedDuration, setSelectedDuration] = useState<string>('all');

  const fetchDestinationsData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await destinationService.fetchDestinations();
      setDestinations(res.destinations);
      setIsLive(res.isLive);
      if (res.error && !res.isLive) {
        setError(res.error);
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to connect to destination server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinationsData();
  }, []);

  const categories = [
    { id: 'all', label: 'All Modules', icon: 'all_inclusive' },
    { id: 'destinations', label: 'Destinations', icon: 'landscape' },
    { id: 'heritage', label: 'Culture & Heritage', icon: 'temple_hindu' },
    { id: 'adventure', label: 'Adventure', icon: 'hiking' },
    { id: 'nature', label: 'Nature Escapes', icon: 'forest' },
    { id: 'gems', label: 'Hidden Gems', icon: 'auto_awesome' },
  ];

  const allStates = useMemo(() => {
    const pool = destinations.length > 0 ? destinations : DESTINATIONS_DATA;
    return Array.from(new Set(pool.map(d => d.state))).sort();
  }, [destinations]);

  const handleStateToggle = (stateName: string) => {
    setSelectedStates(prev => 
      prev.includes(stateName) ? prev.filter(s => s !== stateName) : [...prev, stateName]
    );
  };

  const handleResetFilters = () => {
    setKeyword('');
    setSelectedRegion('all');
    setBudgetCap(80000);
    setActiveCategory('all');
    setHiddenGemsOnly(false);
    setSelectedStates([]);
    setSelectedDuration('all');
    setSearchParams({});
  };

  // Filtered destinations logic
  const filteredDestinations = useMemo(() => {
    const pool = destinations.length > 0 ? destinations : DESTINATIONS_DATA;
    return pool.filter(dest => {
      // Keyword
      if (keyword.trim()) {
        const query = keyword.toLowerCase();
        const matchesName = dest.name.toLowerCase().includes(query);
        const matchesState = dest.state.toLowerCase().includes(query);
        const matchesTag = dest.tagline.toLowerCase().includes(query);
        const matchesCat = dest.categories.some(c => c.toLowerCase().includes(query));
        if (!matchesName && !matchesState && !matchesTag && !matchesCat) return false;
      }

      // Region
      if (selectedRegion !== 'all') {
        if (dest.region.toLowerCase() !== selectedRegion.toLowerCase()) return false;
      }

      // Budget Cap
      if (dest.starting_budget_inr > budgetCap) return false;

      // Hidden Gems Only
      if (hiddenGemsOnly && !dest.is_hidden_gem) return false;

      // Category Pill
      if (activeCategory === 'gems' && !dest.is_hidden_gem) return false;
      if (activeCategory === 'heritage' && !dest.categories.some(c => c.toLowerCase().includes('heritage') || c.toLowerCase().includes('culture'))) return false;
      if (activeCategory === 'adventure' && !dest.categories.some(c => c.toLowerCase().includes('adventure') || c.toLowerCase().includes('trek'))) return false;
      if (activeCategory === 'nature' && !dest.categories.some(c => c.toLowerCase().includes('nature') || c.toLowerCase().includes('eco'))) return false;

      // States Filter
      if (selectedStates.length > 0 && !selectedStates.includes(dest.state)) return false;

      // Duration Filter
      if (selectedDuration === 'short' && dest.recommended_duration_days > 3) return false;
      if (selectedDuration === 'medium' && (dest.recommended_duration_days <= 3 || dest.recommended_duration_days > 5)) return false;
      if (selectedDuration === 'long' && dest.recommended_duration_days <= 5) return false;

      return true;
    });
  }, [destinations, keyword, selectedRegion, budgetCap, hiddenGemsOnly, activeCategory, selectedStates, selectedDuration]);

  return (
    <div className="flex flex-col w-full">
      
      {/* Discover Hero Header */}
      <section className="relative w-full bg-surface-container-low px-6 lg:px-12 pt-12 pb-16 overflow-hidden">
        <div className="absolute -top-36 -right-24 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl transform-gpu pointer-events-none"></div>
        <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-secondary-fixed/40 blur-3xl transform-gpu pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <h1 className="font-display-hero text-headline-xl lg:text-display-hero text-on-surface tracking-tight max-w-4xl font-bold">
            Find Your Next <span className="text-primary italic font-serif">Favourite Place</span>
          </h1>

          <p className="mt-4 font-body-lg text-base lg:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Explore curated destinations, hidden regional gems, and authentic cultural experiences across India.
          </p>

          {/* Search & Filter Capsule */}
          <div className="w-full max-w-5xl mt-10 bg-surface-container-lowest rounded-3xl shadow-xl p-4 md:p-5 flex flex-col lg:flex-row items-stretch lg:items-center gap-4 border border-outline-variant/30">
            
            {/* Input: Keyword */}
            <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-surface-container-lowest rounded-2xl">
              <span className="material-symbols-outlined text-primary text-2xl">search</span>
              <div className="text-left w-full min-w-0">
                <span className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold">Where to?</span>
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Search Goa, Spiti, Ziro, Kerala..."
                  className="w-full bg-transparent font-headline text-sm lg:text-base text-on-surface focus:outline-none placeholder:text-outline-variant truncate font-semibold"
                />
              </div>
            </div>

            <div className="hidden lg:block w-px h-10 bg-outline-variant/30"></div>

            {/* Dropdown: Region */}
            <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-surface-container-lowest rounded-2xl">
              <span className="material-symbols-outlined text-primary text-2xl">public</span>
              <div className="text-left w-full">
                <span className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold">Geographic Region</span>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full bg-transparent font-headline text-sm lg:text-base text-on-surface focus:outline-none cursor-pointer font-semibold"
                >
                  <option value="all">Pan-India (All Regions)</option>
                  <option value="north">North • Himalayas & Plains</option>
                  <option value="south">South • Coastal & Ghats</option>
                  <option value="east">East • Delta & Heritage</option>
                  <option value="west">West • Desert & Sahyadris</option>
                  <option value="northeast">North-East • Seven Sisters</option>
                </select>
              </div>
            </div>

            <div className="hidden lg:block w-px h-10 bg-outline-variant/30"></div>

            {/* Budget Slider */}
            <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-surface-container-lowest rounded-2xl">
              <span className="material-symbols-outlined text-primary text-2xl">payments</span>
              <div className="text-left w-full">
                <div className="flex justify-between items-center">
                  <span className="font-headline text-xs uppercase tracking-wider text-secondary font-bold">Max Budget</span>
                  <span className="font-headline text-xs text-primary font-bold">₹{budgetCap.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="80000"
                  step="2500"
                  value={budgetCap}
                  onChange={(e) => setBudgetCap(Number(e.target.value))}
                  className="w-full accent-primary h-1.5 cursor-pointer bg-surface-container-high rounded-lg mt-1"
                />
              </div>
            </div>

            {/* Action Button */}
            <a
              href="#results"
              className="flex items-center justify-center gap-2 bg-primary-container text-on-primary hover:bg-primary font-headline text-sm lg:text-base font-bold px-8 py-4 rounded-2xl transition-all shadow-md shrink-0"
            >
              <span>Explore Now</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </a>
          </div>

          {/* Trending Searches */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="font-headline text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
              Trending searches:
            </span>
            {['Ziro Valley', 'Chopta Meadows', 'Gokarna Secret Beaches', 'Dawki River', 'Varanasi Ghats'].map(term => (
              <button
                key={term}
                type="button"
                onClick={() => setKeyword(term)}
                className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-body-sm text-xs hover:bg-surface-variant transition-colors"
              >
                {term}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Category Navigation Pills Bar */}
      <div className="w-full bg-surface-container-lowest sticky top-20 z-30 shadow-sm border-b border-outline-variant/20">
        <div data-lenis-prevent className="max-w-7xl mx-auto px-6 lg:px-12 py-4 overflow-x-auto scrollbar-none flex items-center gap-3">
          {categories.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                if (cat.id === 'gems') setHiddenGemsOnly(true);
              }}
              className={`px-5 py-2 rounded-full font-headline text-xs sm:text-sm font-semibold shrink-0 flex items-center gap-2 transition-all ${
                activeCategory === cat.id
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'bg-surface-container hover:bg-surface-variant text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-base">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Exploration Grid with Filter Sidebar */}
      <section className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-12" id="results">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Filter Sidebar (4 Cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-md flex flex-col gap-6 sticky top-36 border border-outline-variant/20">
              
              <div className="flex items-center justify-between pb-4 border-b border-surface-container">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">tune</span>
                  <h3 className="font-headline text-headline-sm text-on-surface font-bold">Filter Journeys</h3>
                </div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="font-headline text-xs text-primary hover:underline uppercase tracking-wider font-bold"
                >
                  Reset
                </button>
              </div>

              {/* Hidden Gems Toggle Switch */}
              <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                    <span className="material-symbols-outlined text-xl">auto_awesome</span>
                  </div>
                  <div>
                    <p className="font-headline text-sm text-on-surface font-bold">Hidden Gems Only</p>
                    <p className="font-body-sm text-xs text-on-surface-variant">Uncrowded & pristine</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hiddenGemsOnly}
                    onChange={(e) => setHiddenGemsOnly(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
                </label>
              </div>

              {/* State Filter */}
              <div className="flex flex-col gap-3">
                <label className="font-headline text-xs text-on-surface font-bold uppercase tracking-wider">
                  Destination State
                </label>
                <div className="grid grid-cols-2 gap-2 text-on-surface font-body-sm text-xs">
                  {allStates.map(stateName => (
                    <label
                      key={stateName}
                      className={`flex items-center gap-2 p-2 rounded-xl cursor-pointer transition-colors ${
                        selectedStates.includes(stateName) ? 'bg-primary-fixed/40 font-bold text-primary' : 'hover:bg-surface-container-low'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedStates.includes(stateName)}
                        onChange={() => handleStateToggle(stateName)}
                        className="rounded text-primary accent-primary"
                      />
                      <span className="truncate">{stateName}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration Filter */}
              <div className="flex flex-col gap-3 pt-4 border-t border-surface-container">
                <label className="font-headline text-xs text-on-surface font-bold uppercase tracking-wider">
                  Trip Duration
                </label>
                <div className="flex flex-col gap-2">
                  {[
                    { id: 'all', label: 'Any Duration' },
                    { id: 'short', label: 'Weekend Getaway (2 - 3 Days)' },
                    { id: 'medium', label: 'Standard Route (4 - 5 Days)' },
                    { id: 'long', label: 'Grand Expedition (6+ Days)' }
                  ].map(dur => (
                    <label key={dur.id} className="flex items-center gap-2 text-xs font-body-sm cursor-pointer p-1">
                      <input
                        type="radio"
                        name="durationFilter"
                        checked={selectedDuration === dur.id}
                        onChange={() => setSelectedDuration(dur.id)}
                        className="accent-primary"
                      />
                      <span>{dur.label}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Right Column: Destination Cards Grid (8 Cols) */}
          <main className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Server status & Error notice banner */}
            {error && !isLive && (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-on-surface">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-amber-600 text-xl">info</span>
                  <span className="font-headline text-xs sm:text-sm text-on-surface">
                    {error}. Showing verified offline benchmark catalog.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={fetchDestinationsData}
                  className="px-3.5 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-800 text-xs font-headline font-bold shrink-0 self-start sm:self-auto transition-colors"
                >
                  Retry Connection
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <p className="font-body-md text-sm text-on-surface-variant">
                  Showing <strong className="text-on-surface">{filteredDestinations.length}</strong> curated destinations
                </p>
              </div>

              {hiddenGemsOnly && (
                <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-headline font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  Hidden Gems Active
                </span>
              )}
            </div>

            {loading ? (
              /* Loading Skeleton Grid */
              <div className="grid grid-cols-1 gap-5">
                {[1, 2, 3, 4].map(idx => (
                  <div
                    key={idx}
                    className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-outline-variant/20 flex flex-col animate-pulse"
                  >
                    <div className="h-56 bg-surface-container-high"></div>
                    <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="h-5 bg-surface-container-high rounded w-3/4"></div>
                        <div className="h-3.5 bg-surface-container-high rounded w-full"></div>
                        <div className="h-3.5 bg-surface-container-high rounded w-2/3"></div>
                      </div>
                      <div className="pt-3 border-t border-surface-container flex justify-between items-center">
                        <div className="h-4 bg-surface-container-high rounded w-20"></div>
                        <div className="h-8 bg-surface-container-high rounded-full w-24"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredDestinations.length === 0 ? (
              <div className="bg-surface-container-lowest rounded-3xl p-12 text-center border border-outline-variant/20 space-y-4">
                <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto text-primary">
                  <span className="material-symbols-outlined text-3xl">search_off</span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface font-bold">No destinations found</h3>
                <p className="font-body-md text-sm text-on-surface-variant max-w-md mx-auto">
                  Try adjusting your budget slider, clearing state selections, or resetting search filters to see all available places.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-headline text-sm font-bold shadow-sm hover:bg-primary-container transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredDestinations.map(dest => (
                  <div
                    key={dest.id}
                    className="group bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-outline-variant/20"
                  >
                    <div className="relative h-56 overflow-hidden bg-surface-container">
                      <img
                        src={dest.hero_image}
                        alt={dest.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {dest.is_hidden_gem && (
                        <div className="absolute top-3 left-3 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-headline font-bold flex items-center gap-1 shadow-sm">
                          <span className="material-symbols-outlined text-xs">auto_awesome</span>
                          Hidden Gem
                        </div>
                      )}
                      <div className="absolute bottom-3 right-3 bg-on-background/75 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-headline text-on-primary">
                        {dest.recommended_duration_days}D • ₹{dest.starting_budget_inr.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1 justify-between space-y-3">
                      <div>
                        <div className="flex items-baseline justify-between mb-1">
                          <h4 className="font-headline text-lg text-on-surface font-bold group-hover:text-primary transition-colors">
                            {dest.name}
                          </h4>
                          <span className="font-headline text-xs font-bold text-primary">
                            ★ {dest.rating}
                          </span>
                        </div>
                        <p className="font-body-sm text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                          {dest.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-surface-container">
                        <Link
                          to={`/destinations/${dest.slug}`}
                          className="font-headline text-xs font-bold text-on-surface hover:text-primary transition-colors"
                        >
                          View Guide
                        </Link>
                        <Link
                          to={`/plan-a-trip?dest=${encodeURIComponent(dest.name)}&budget=${dest.starting_budget_inr}&days=${dest.recommended_duration_days}`}
                          className="px-4 py-1.5 rounded-full bg-primary-container text-on-primary font-headline text-xs font-bold hover:bg-primary transition-all flex items-center gap-1"
                        >
                          <span>Plan Trip</span>
                          <span className="material-symbols-outlined text-xs">arrow_forward</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </main>

        </div>
      </section>

    </div>
  );
};
