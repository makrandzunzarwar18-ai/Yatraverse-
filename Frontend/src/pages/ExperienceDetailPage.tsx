import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { EXPERIENCES_DATA } from '../data/experiencesData';
import { destinationService } from '../services/destinationService';
import { Experience } from '../types/destination';

export const ExperienceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [addedToast, setAddedToast] = useState(false);

  const [exp, setExp] = useState<Experience | null>(() => {
    return EXPERIENCES_DATA.find(e => e.slug.toLowerCase() === slug?.toLowerCase()) || null;
  });
  const [loading, setLoading] = useState(!exp);
  const [error, setError] = useState<string | null>(null);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let isMounted = true;
    const loadExperience = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await destinationService.fetchExperienceBySlug(slug);
        if (isMounted) {
          if (res.experience) {
            setExp(res.experience);
            setIsLive(res.isLive);
          } else {
            setError(res.error || 'Experience not found');
          }
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err?.message || 'Error loading experience details');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadExperience();
    return () => { isMounted = false; };
  }, [slug]);

  const handleAddToTrip = () => {
    if (!exp) return;
    setAddedToast(true);
    setTimeout(() => {
      navigate(`/plan-a-trip?dest=${encodeURIComponent(exp.location)}&budget=${exp.indicative_cost_inr * 10}`);
    }, 1200);
  };

  if (loading && !exp) {
    return (
      <div className="flex flex-col w-full bg-background pb-28">
        <div className="w-full h-[400px] lg:h-[460px] bg-surface-container animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="h-44 bg-surface-container rounded-3xl animate-pulse"></div>
              <div className="h-44 bg-surface-container rounded-3xl animate-pulse"></div>
            </div>
            <div className="lg:col-span-4">
              <div className="h-72 bg-surface-container rounded-3xl animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!exp) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto text-primary">
          <span className="material-symbols-outlined text-3xl">sentiment_dissatisfied</span>
        </div>
        <h2 className="font-headline text-headline-md text-on-surface font-bold">Experience Not Found</h2>
        <p className="font-body-md text-sm text-on-surface-variant">
          We could not find the experience you were looking for.
        </p>
        <Link
          to="/experiences"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-headline text-sm font-bold shadow-sm hover:bg-primary-container transition-all"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          <span>Back to All Experiences</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full bg-background pb-28">
      
      {/* Hero Header */}
      <div className="relative w-full h-[400px] lg:h-[460px] overflow-hidden bg-surface-container">
        <img
          src={exp.image_url}
          alt={exp.title}
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/40 to-transparent"></div>

        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-12 text-on-primary space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-headline text-xs font-bold uppercase tracking-wider">
              {exp.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-surface-container-lowest/20 backdrop-blur-md font-headline text-xs">
              {exp.location}
            </span>
          </div>

          <h1 className="font-display-hero text-headline-lg lg:text-headline-xl text-on-primary font-bold tracking-tight">
            {exp.title}
          </h1>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-4">
              <h2 className="font-headline text-headline-sm text-on-surface font-bold">About This Experience</h2>
              <p className="font-body-lg text-base text-on-surface-variant leading-relaxed">
                {exp.full_description}
              </p>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-4">
              <h3 className="font-headline text-headline-sm text-on-surface font-bold">What's Included</h3>
              <ul className="space-y-2.5">
                {exp.what_is_included.map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm font-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-2">
              <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-base">info</span>
                <span>Practical Guidelines</span>
              </h4>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                {exp.practical_notes}
              </p>
            </div>
          </div>

          {/* Right Column: Host & Action Card (4 cols) */}
          <aside className="lg:col-span-4 sticky top-24 space-y-6">
            <div className="bg-surface-container-lowest rounded-3xl p-6 lg:p-7 shadow-md border border-outline-variant/20 space-y-6">
              <div className="pb-4 border-b border-surface-container">
                <span className="font-headline text-xs text-on-surface-variant uppercase tracking-wider block font-bold">
                  Indicative Host Rate
                </span>
                <p className="font-headline text-headline-md text-primary font-bold mt-1">
                  ₹{exp.indicative_cost_inr.toLocaleString('en-IN')}
                  <span className="font-body-sm text-xs text-on-surface-variant font-normal"> / person</span>
                </p>
                <p className="font-body-sm text-xs text-secondary mt-1">
                  Duration: ~{exp.duration_hours} hours
                </p>
              </div>

              {/* Host Profile */}
              <div className="p-4 rounded-2xl bg-surface-container-low flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-bold text-lg shrink-0">
                  {exp.host_name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-headline text-sm font-bold text-on-surface">{exp.host_name}</h4>
                  <p className="font-headline text-[11px] text-primary font-semibold">{exp.host_badge}</p>
                </div>
              </div>

              {/* Add to my trip button */}
              <button
                type="button"
                onClick={handleAddToTrip}
                className="w-full py-4 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">add_circle</span>
                <span>{addedToast ? 'Added! Launching Planner...' : 'Add to Trip Planner'}</span>
              </button>

              <p className="font-body-sm text-xs text-on-surface-variant text-center">
                Direct community connection with 0% middleman fees.
              </p>
            </div>
          </aside>

        </div>
      </div>

    </div>
  );
};
