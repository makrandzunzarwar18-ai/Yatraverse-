import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const QuickPlannerWidget: React.FC = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('Goa & Konkan Coast');
  const [budget, setBudget] = useState('25000');
  const [duration, setDuration] = useState('5');
  const [travelerConfig, setTravelerConfig] = useState('couple');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const queryParams = new URLSearchParams({
      dest: destination,
      budget: budget.replace(/[^0-9]/g, ''),
      days: duration,
      type: travelerConfig
    });
    navigate(`/plan-a-trip?${queryParams.toString()}`);
  };

  const handleQuickTheme = (themeDest: string, approxBudget: string, days: string) => {
    setDestination(themeDest);
    setBudget(approxBudget);
    setDuration(days);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-6 lg:px-12 -mt-10 lg:-mt-14 z-20 w-full" id="trip-planner">
      <div className="bg-surface-container-lowest rounded-3xl shadow-xl p-6 lg:p-8 border border-outline-variant/20">
        
        {/* Header bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-2xl">travel_explore</span>
            </div>
            <div>
              <h2 className="font-headline text-headline-sm text-on-surface font-bold">
                AI Trip Architect
              </h2>
              <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">
                Customize destination, budget in INR, and travel mode instantly
              </p>
            </div>
          </div>

          {/* Mode Switch Pills */}
          <div className="inline-flex p-1 bg-surface-container rounded-full text-on-surface-variant font-headline text-xs font-semibold self-start md:self-auto">
            <button type="button" className="px-4 py-2 rounded-full bg-primary text-on-primary shadow-sm transition-all">
              Instant Planner
            </button>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="px-4 py-2 rounded-full hover:text-on-surface transition-all"
            >
              Curated Packages
            </button>
            <button
              type="button"
              onClick={() => navigate('/experiences')}
              className="px-4 py-2 rounded-full hover:text-on-surface transition-all"
            >
              Local Expeditions
            </button>
          </div>
        </div>

        {/* Floating Form Grid */}
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
          
          {/* Destination */}
          <div className="flex flex-col bg-surface-container-low rounded-2xl p-3.5 focus-within:ring-2 focus-within:ring-primary/40 transition-all">
            <label className="font-headline text-xs uppercase tracking-wider text-on-surface-variant mb-1 flex items-center gap-1.5 font-bold">
              <span className="material-symbols-outlined text-base text-primary">location_on</span> Destination
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where to? (e.g. Goa, Ladakh)"
              className="bg-transparent font-headline text-sm text-on-surface font-semibold focus:outline-none w-full"
              required
            />
          </div>

          {/* Budget INR */}
          <div className="flex flex-col bg-surface-container-low rounded-2xl p-3.5 focus-within:ring-2 focus-within:ring-primary/40 transition-all">
            <label className="font-headline text-xs uppercase tracking-wider text-on-surface-variant mb-1 flex items-center gap-1.5 font-bold">
              <span className="material-symbols-outlined text-base text-primary">payments</span> Total Budget (INR)
            </label>
            <div className="flex items-center gap-1">
              <span className="font-headline text-sm text-primary font-bold">₹</span>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Budget in ₹"
                className="bg-transparent font-headline text-sm text-on-surface font-semibold focus:outline-none w-full"
                required
              />
            </div>
          </div>

          {/* Duration */}
          <div className="flex flex-col bg-surface-container-low rounded-2xl p-3.5 focus-within:ring-2 focus-within:ring-primary/40 transition-all">
            <label className="font-headline text-xs uppercase tracking-wider text-on-surface-variant mb-1 flex items-center gap-1.5 font-bold">
              <span className="material-symbols-outlined text-base text-primary">calendar_today</span> Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="bg-transparent font-headline text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
            >
              <option value="3">3 Days / 2 Nights (Weekend)</option>
              <option value="5">5 Days / 4 Nights (Balanced)</option>
              <option value="7">7 Days / 6 Nights (Explorer)</option>
              <option value="10">10 Days / 9 Nights (Grand Tour)</option>
            </select>
          </div>

          {/* Travelers & Style */}
          <div className="flex flex-col bg-surface-container-low rounded-2xl p-3.5 focus-within:ring-2 focus-within:ring-primary/40 transition-all">
            <label className="font-headline text-xs uppercase tracking-wider text-on-surface-variant mb-1 flex items-center gap-1.5 font-bold">
              <span className="material-symbols-outlined text-base text-primary">group</span> Travelers & Style
            </label>
            <select
              value={travelerConfig}
              onChange={(e) => setTravelerConfig(e.target.value)}
              className="bg-transparent font-headline text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
            >
              <option value="couple">2 Adults • Couple</option>
              <option value="solo">Solo • Backpacker</option>
              <option value="family">Family (3-4) • Comfort</option>
              <option value="friends">Squad (4+) • Adventure</option>
            </select>
          </div>

          {/* Action Button */}
          <div className="flex items-center">
            <button
              type="submit"
              className="w-full h-full min-h-[58px] bg-primary-container text-on-primary hover:bg-primary font-headline text-sm lg:text-base font-bold rounded-2xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
            >
              <span className="material-symbols-outlined text-xl">auto_fix_high</span>
              <span>Generate Itinerary</span>
            </button>
          </div>

        </form>

        {/* Quick theme tags */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-surface-container text-on-surface-variant font-headline text-xs">
          <span className="text-on-surface font-bold uppercase tracking-wider mr-2">
            Trending Themes:
          </span>
          <button
            type="button"
            onClick={() => handleQuickTheme('Chopta & Tungnath', '11500', '4')}
            className="px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface transition-colors flex items-center gap-1.5 font-medium"
          >
            <span className="material-symbols-outlined text-sm text-primary">forest</span>
            Himalayan Treks
          </button>
          <button
            type="button"
            onClick={() => handleQuickTheme('Goa & Konkan Coast', '25000', '5')}
            className="px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface transition-colors flex items-center gap-1.5 font-medium"
          >
            <span className="material-symbols-outlined text-sm text-primary">beach_access</span>
            Coastal Coves
          </button>
          <button
            type="button"
            onClick={() => handleQuickTheme('Varanasi', '8500', '3')}
            className="px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface transition-colors flex items-center gap-1.5 font-medium"
          >
            <span className="material-symbols-outlined text-sm text-primary">temple_hindu</span>
            Spiritual Ghats
          </button>
          <button
            type="button"
            onClick={() => handleQuickTheme('Meghalaya & Dawki', '18200', '6')}
            className="px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface transition-colors flex items-center gap-1.5 font-medium"
          >
            <span className="material-symbols-outlined text-sm text-primary">water</span>
            Living Bridges
          </button>
        </div>

      </div>
    </section>
  );
};
