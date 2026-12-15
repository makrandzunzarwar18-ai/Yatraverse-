import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { EXPERIENCES_DATA } from '../data/experiencesData';
import { destinationService } from '../services/destinationService';
import { Experience } from '../types/destination';

export const ExperiencesPage: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>(EXPERIENCES_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLive, setIsLive] = useState(false);

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchExperiencesData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await destinationService.fetchExperiences();
      setExperiences(res.experiences);
      setIsLive(res.isLive);
      if (res.error && !res.isLive) {
        setError(res.error);
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch experiences');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiencesData();
  }, []);

  const filtered = experiences.filter(exp => {
    if (activeCategory !== 'all' && exp.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return exp.title.toLowerCase().includes(q) || exp.location.toLowerCase().includes(q) || exp.host_name.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="flex flex-col w-full bg-background pb-24">
      
      {/* Editorial Header */}
      <section className="relative w-full bg-surface-container-low px-6 lg:px-12 pt-12 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h1 className="font-display-hero text-headline-xl lg:text-display-hero text-on-surface font-bold tracking-tight">
            Authentic Local Experiences
          </h1>

          <p className="font-body-lg text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Direct encounters with master potters, living root bridge elders, sacred boatmen, and monastic mask sculptors.
          </p>

          {/* Search bar */}
          <div className="max-w-md mx-auto pt-4">
            <div className="flex items-center gap-2 p-3 rounded-2xl bg-surface-container-lowest shadow-sm border border-outline-variant/30">
              <span className="material-symbols-outlined text-primary text-xl pl-2">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by craft, guide, or location..."
                className="w-full bg-transparent font-headline text-sm text-on-surface focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="w-full bg-surface-container-lowest border-b border-outline-variant/20 sticky top-20 z-20">
        <div data-lenis-prevent className="max-w-7xl mx-auto px-6 lg:px-12 py-3.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {['all', 'Local Crafts', 'Adventure', 'Culture & Heritage'].map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-headline text-xs font-bold shrink-0 transition-colors ${
                activeCategory === cat
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container hover:bg-surface-variant text-on-surface'
              }`}
            >
              {cat === 'all' ? 'All Experiences' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Experience Cards Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 w-full">
        {/* Error notice banner */}
        {error && !isLive && (
          <div className="mb-6 bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-on-surface">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-amber-600 text-xl">info</span>
              <span className="font-headline text-xs sm:text-sm text-on-surface">
                {error}. Showing verified offline experiences catalog.
              </span>
            </div>
            <button
              type="button"
              onClick={fetchExperiencesData}
              className="px-3.5 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-800 text-xs font-headline font-bold shrink-0 self-start sm:self-auto transition-colors"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Live database indicator */}
        <div className="flex items-center justify-between pb-6">
          <div className="flex items-center gap-2.5">
            <span className="font-body-md text-sm text-on-surface-variant">
              Showing <strong className="text-on-surface">{filtered.length}</strong> verified encounters
            </span>
          </div>

          {(activeCategory !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="text-xs font-headline text-primary font-bold hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>

        {loading ? (
          /* Skeletons */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map(idx => (
              <div
                key={idx}
                className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-outline-variant/20 flex flex-col sm:flex-row animate-pulse"
              >
                <div className="sm:w-2/5 h-60 sm:h-auto bg-surface-container-high"></div>
                <div className="sm:w-3/5 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="h-4 bg-surface-container-high rounded w-1/3"></div>
                    <div className="h-5 bg-surface-container-high rounded w-3/4"></div>
                    <div className="h-3.5 bg-surface-container-high rounded w-full"></div>
                    <div className="h-3.5 bg-surface-container-high rounded w-2/3"></div>
                  </div>
                  <div className="pt-3 border-t border-surface-container flex justify-between items-center">
                    <div className="h-4 bg-surface-container-high rounded w-20"></div>
                    <div className="h-4 bg-surface-container-high rounded w-16"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          /* Empty State */
          <div className="bg-surface-container-lowest rounded-3xl p-12 text-center border border-outline-variant/20 space-y-4">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto text-primary">
              <span className="material-symbols-outlined text-3xl">search_off</span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface font-bold">No experiences found</h3>
            <p className="font-body-md text-sm text-on-surface-variant max-w-md mx-auto">
              No local artisan experiences match your current query. Try resetting your search or exploring other categories.
            </p>
            <button
              type="button"
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-headline text-sm font-bold shadow-sm hover:bg-primary-container transition-all"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map(exp => (
            <div
              key={exp.id}
              className="group bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row border border-outline-variant/20"
            >
              <div className="sm:w-2/5 h-60 sm:h-auto overflow-hidden relative bg-surface-container">
                <img
                  src={exp.image_url}
                  alt={exp.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-inverse-surface/80 text-inverse-on-surface text-[10px] font-headline font-bold">
                  {exp.category}
                </span>
              </div>

              <div className="sm:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-headline text-secondary">
                    <span className="material-symbols-outlined text-sm text-primary">location_on</span>
                    <span>{exp.location}</span>
                  </div>

                  <h3 className="font-headline text-base font-bold text-on-surface group-hover:text-primary transition-colors">
                    {exp.title}
                  </h3>

                  <p className="font-body-sm text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                    {exp.short_description}
                  </p>

                  <div className="pt-1 flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-headline font-semibold">
                      Host: {exp.host_name}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-surface-container flex items-center justify-between">
                  <span className="font-headline text-xs font-bold text-primary">
                    ₹{exp.indicative_cost_inr.toLocaleString('en-IN')} / person
                  </span>
                  <Link
                    to={`/experiences/${exp.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-headline text-primary font-bold hover:underline"
                  >
                    <span>View Details</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>

    </div>
  );
};
