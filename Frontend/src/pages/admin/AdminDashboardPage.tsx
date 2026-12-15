import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService, DashboardStatsData } from '../../services/adminService';

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminService.getDashboardStats();
      setStats(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-28 bg-surface-container rounded-3xl animate-pulse"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-surface-container rounded-3xl animate-pulse"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 h-80 bg-surface-container rounded-3xl animate-pulse"></div>
          <div className="lg:col-span-4 h-80 bg-surface-container rounded-3xl animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Top Welcome & System Status Banner */}
      <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="font-display-hero text-headline-md sm:text-headline-lg text-on-surface font-bold tracking-tight">
            Administrator Dashboard
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
            Real-time catalog monitoring and content curation across Indian destinations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/destinations/new"
            className="px-4 py-2.5 rounded-full bg-primary-container text-on-primary font-headline text-xs font-bold hover:bg-primary shadow-sm transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-base">add</span>
            <span>Add Destination</span>
          </Link>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-on-surface flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-600">warning</span>
            <span className="font-headline text-xs font-semibold">{error}</span>
          </div>
          <button onClick={fetchStats} className="text-xs font-headline font-bold text-primary hover:underline">
            Retry
          </button>
        </div>
      )}

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-headline text-xs font-bold uppercase tracking-wider text-secondary">
              Total Destinations
            </span>
            <div className="w-10 h-10 rounded-2xl bg-primary-fixed/40 text-primary flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">landscape</span>
            </div>
          </div>
          <div>
            <div className="font-display-hero text-headline-xl text-on-surface font-bold">
              {stats?.total_destinations || 0}
            </div>
            <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
              Across all Indian geographic regions
            </p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-headline text-xs font-bold uppercase tracking-wider text-secondary">
              Hidden Gems
            </span>
            <div className="w-10 h-10 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">auto_awesome</span>
            </div>
          </div>
          <div>
            <div className="font-display-hero text-headline-xl text-on-surface font-bold">
              {stats?.hidden_gems_count || 0}
            </div>
            <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
              Uncrowded, pristine eco-terrains
            </p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-headline text-xs font-bold uppercase tracking-wider text-secondary">
              Artisan Experiences
            </span>
            <div className="w-10 h-10 rounded-2xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">handyman</span>
            </div>
          </div>
          <div>
            <div className="font-display-hero text-headline-xl text-on-surface font-bold">
              {stats?.total_experiences || 0}
            </div>
            <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
              Verified master guides & workshops
            </p>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-headline text-xs font-bold uppercase tracking-wider text-secondary">
              Community Reviews
            </span>
            <div className="w-10 h-10 rounded-2xl bg-surface-container-high text-on-surface flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">star</span>
            </div>
          </div>
          <div>
            <div className="font-display-hero text-headline-xl text-on-surface font-bold">
              {(stats?.total_reviews_logged || 0).toLocaleString('en-IN')}
            </div>
            <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
              Total travelers feedback logged
            </p>
          </div>
        </div>

      </div>

      {/* Breakdown Grids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Regional & State Distributions (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Regional Distribution */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-xl">map</span>
                <h3 className="font-headline text-headline-sm text-on-surface font-bold">
                  Destinations by Geographic Region
                </h3>
              </div>
              <span className="font-headline text-xs text-on-surface-variant font-semibold">
                {Object.keys(stats?.destinations_by_region || {}).length} Active Zones
              </span>
            </div>

            <div className="space-y-3 pt-2">
              {Object.entries(stats?.destinations_by_region || {}).map(([region, count]) => {
                const total = stats?.total_destinations || 1;
                const percentage = Math.round((count / total) * 100);
                return (
                  <div key={region} className="space-y-1">
                    <div className="flex justify-between items-center text-xs font-headline font-semibold">
                      <span className="text-on-surface">{region} India</span>
                      <span className="text-secondary">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                      <div
                        className="h-full bg-primary-container rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* State Distribution Chips */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-xl">location_city</span>
                <h3 className="font-headline text-headline-sm text-on-surface font-bold">
                  Destinations by State / UT
                </h3>
              </div>
              <span className="font-headline text-xs text-on-surface-variant font-semibold">
                {Object.keys(stats?.destinations_by_state || {}).length} States
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {Object.entries(stats?.destinations_by_state || {}).map(([st, cnt]) => (
                <div
                  key={st}
                  className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface font-headline text-xs font-semibold flex items-center gap-2"
                >
                  <span>{st}</span>
                  <span className="w-5 h-5 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-bold flex items-center justify-center">
                    {cnt}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Quick Recent List (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-xl">schedule</span>
                <h3 className="font-headline text-headline-sm text-on-surface font-bold">
                  Recently Managed
                </h3>
              </div>
              <Link
                to="/admin/destinations"
                className="font-headline text-xs font-bold text-primary hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {(stats?.recent_destinations || []).slice(0, 5).map((d) => (
                <div
                  key={d.id}
                  className="p-3 rounded-2xl bg-surface-container-low/50 hover:bg-surface-container-low transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={d.hero_image}
                      alt={d.name}
                      className="w-11 h-11 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-headline text-xs font-bold text-on-surface truncate">
                        {d.name}
                      </p>
                      <p className="font-body-sm text-[11px] text-on-surface-variant truncate">
                        {d.state} • ₹{d.starting_budget_inr.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <Link
                      to={`/destinations/${d.slug}`}
                      target="_blank"
                      className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container"
                      title="View public guide"
                    >
                      <span className="material-symbols-outlined text-base">visibility</span>
                    </Link>
                    <Link
                      to={`/admin/destinations/${d.slug}/edit`}
                      className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container"
                      title="Edit destination"
                    >
                      <span className="material-symbols-outlined text-base">edit</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/admin/destinations"
                className="w-full py-2.5 rounded-xl bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Browse All {stats?.total_destinations || 0} Destinations</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

