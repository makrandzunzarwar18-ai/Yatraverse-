import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Destination } from '../../types/destination';
import { adminService } from '../../services/adminService';

export const AdminDestinationsListPage: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [hiddenGemFilter, setHiddenGemFilter] = useState<'all' | 'gems' | 'regular'>('all');

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState<Destination | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchDestinations = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminService.listDestinations();
      setDestinations(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch destinations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  // Compute available states
  const allStates = useMemo(() => {
    return Array.from(new Set(destinations.map(d => d.state))).sort();
  }, [destinations]);

  // Client-side filtering
  const filtered = useMemo(() => {
    return destinations.filter(d => {
      if (selectedRegion !== 'all' && d.region.toLowerCase() !== selectedRegion.toLowerCase()) {
        return false;
      }
      if (selectedState !== 'all' && d.state.toLowerCase() !== selectedState.toLowerCase()) {
        return false;
      }
      if (hiddenGemFilter === 'gems' && !d.is_hidden_gem) return false;
      if (hiddenGemFilter === 'regular' && d.is_hidden_gem) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          d.name.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.tagline.toLowerCase().includes(q) ||
          d.slug.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [destinations, selectedRegion, selectedState, hiddenGemFilter, searchQuery]);

  // Handle Delete
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await adminService.deleteDestination(deleteTarget.slug);
      if (res.success) {
        setDestinations(prev => prev.filter(d => d.slug !== deleteTarget.slug && d.id !== deleteTarget.id));
        setSuccessNotice(`Destination "${deleteTarget.name}" has been permanently removed.`);
        setTimeout(() => setSuccessNotice(null), 4000);
      } else {
        setError(res.error || 'Failed to delete destination.');
      }
    } catch (err: any) {
      setError(err?.message || 'Error executing delete request.');
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-surface-container">
        <div>
          <h1 className="font-display-hero text-headline-md text-on-surface font-bold tracking-tight">
            Manage Destinations
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant">
            Create, update, inspect and remove destination records from the live catalog.
          </p>
        </div>

        <Link
          to="/admin/destinations/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-headline text-xs font-bold hover:bg-primary shadow-sm transition-all shrink-0 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-base">add</span>
          <span>Add New Destination</span>
        </Link>
      </div>

      {/* Notifications */}
      {successNotice && (
        <div className="p-4 rounded-2xl bg-primary-fixed/40 border border-primary text-primary font-headline text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span>{successNotice}</span>
          </div>
          <button onClick={() => setSuccessNotice(null)} className="hover:opacity-75">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-error-container text-on-error-container font-headline text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
          <button onClick={() => setError(null)} className="hover:opacity-75">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-surface-container-lowest p-5 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
        
        {/* Search */}
        <div className="flex-1 relative">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, state, tagline, or slug..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
          />
        </div>

        {/* Region Filter */}
        <div className="w-full sm:w-48">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="w-full py-2.5 px-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none cursor-pointer font-medium"
          >
            <option value="all">All Regions</option>
            <option value="north">North India</option>
            <option value="south">South India</option>
            <option value="west">West India</option>
            <option value="east">East India</option>
            <option value="north-east">North-East India</option>
          </select>
        </div>

        {/* State Filter */}
        <div className="w-full sm:w-48">
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full py-2.5 px-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none cursor-pointer font-medium"
          >
            <option value="all">All States / UTs</option>
            {allStates.map(st => (
              <option key={st} value={st.toLowerCase()}>{st}</option>
            ))}
          </select>
        </div>

        {/* Hidden Gem Filter */}
        <div className="w-full sm:w-44">
          <select
            value={hiddenGemFilter}
            onChange={(e) => setHiddenGemFilter(e.target.value as any)}
            className="w-full py-2.5 px-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none cursor-pointer font-medium"
          >
            <option value="all">All Terrains</option>
            <option value="gems">Hidden Gems Only</option>
            <option value="regular">Standard Routes</option>
          </select>
        </div>

        {/* Reset Filter Button */}
        {(searchQuery || selectedRegion !== 'all' || selectedState !== 'all' || hiddenGemFilter !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedRegion('all');
              setSelectedState('all');
              setHiddenGemFilter('all');
            }}
            className="px-3.5 py-2.5 rounded-2xl bg-surface-container hover:bg-surface-variant text-on-surface-variant font-headline text-xs font-semibold shrink-0 transition-colors"
          >
            Reset
          </button>
        )}

      </div>

      {/* Main Table / Cards Content */}
      <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/20 overflow-hidden">
        
        <div className="p-4 px-6 border-b border-surface-container flex items-center justify-between text-xs font-headline font-semibold text-on-surface-variant">
          <span>Displaying <strong>{filtered.length}</strong> of {destinations.length} destinations</span>
          <button
            type="button"
            onClick={fetchDestinations}
            className="hover:text-primary flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            <span>Reload</span>
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="font-headline text-xs text-on-surface-variant font-semibold">
              Loading destinations from database...
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mx-auto text-on-surface-variant">
              <span className="material-symbols-outlined text-3xl">travel_explore</span>
            </div>
            <h3 className="font-headline text-base font-bold text-on-surface">No destinations match filters</h3>
            <p className="font-body-sm text-xs text-on-surface-variant max-w-sm mx-auto">
              Try modifying your search query or reset region and state filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/60 text-[11px] font-headline font-bold uppercase tracking-wider text-secondary border-b border-surface-container">
                  <th className="py-3.5 px-6">Destination</th>
                  <th className="py-3.5 px-4">State & Region</th>
                  <th className="py-3.5 px-4">Duration & Budget</th>
                  <th className="py-3.5 px-4">Category & Gem</th>
                  <th className="py-3.5 px-4">Rating</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container text-xs font-body-sm">
                {filtered.map(dest => (
                  <tr key={dest.id} className="hover:bg-surface-container-low/40 transition-colors group">
                    
                    {/* Destination info */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={dest.hero_image}
                          alt={dest.name}
                          className="w-14 h-14 rounded-2xl object-cover shrink-0 shadow-sm"
                        />
                        <div className="min-w-0">
                          <p className="font-headline text-sm font-bold text-on-surface group-hover:text-primary transition-colors truncate">
                            {dest.name}
                          </p>
                          <p className="text-[11px] text-on-surface-variant font-mono truncate">
                            slug: {dest.slug}
                          </p>
                          <p className="text-[11px] text-on-surface-variant truncate max-w-xs mt-0.5">
                            {dest.tagline}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* State & Region */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="font-headline font-semibold text-on-surface">
                        {dest.state}
                      </div>
                      <div className="text-[11px] text-on-surface-variant">
                        {dest.region} India
                      </div>
                    </td>

                    {/* Duration & Budget */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="font-headline font-semibold text-primary">
                        ₹{dest.starting_budget_inr.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[11px] text-on-surface-variant">
                        {dest.recommended_duration_days} Days / {Math.max(0, dest.recommended_duration_days - 1)} Nights
                      </div>
                    </td>

                    {/* Category & Status */}
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1.5 max-w-xs">
                        {dest.is_hidden_gem && (
                          <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-headline text-[10px] font-bold inline-flex items-center gap-1">
                            <span className="material-symbols-outlined text-[11px]">auto_awesome</span>
                            Hidden Gem
                          </span>
                        )}
                        {(dest.categories || []).slice(0, 2).map((cat, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[10px] font-headline font-medium">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Rating */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="font-headline font-bold text-primary inline-flex items-center gap-1">
                        ★ {dest.rating}
                      </span>
                      <span className="text-[11px] text-on-surface-variant ml-1">
                        ({dest.reviews_count || 0})
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/destinations/${dest.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container"
                          title="View Live Guide"
                        >
                          <span className="material-symbols-outlined text-base">visibility</span>
                        </Link>

                        <Link
                          to={`/admin/destinations/${dest.slug}/edit`}
                          className="p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container"
                          title="Edit Destination"
                        >
                          <span className="material-symbols-outlined text-base">edit</span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => setDeleteTarget(dest)}
                          className="p-2 rounded-xl text-on-surface-variant hover:text-error hover:bg-error-container/20"
                          title="Delete Destination"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-surface-container-lowest max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-outline-variant/30 space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-error-container text-on-error-container flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-2xl">warning</span>
            </div>

            <div className="text-center space-y-2">
              <h3 className="font-headline text-headline-sm text-on-surface font-bold">
                Delete Destination?
              </h3>
              <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Are you sure you want to permanently delete <strong className="text-on-surface">"{deleteTarget.name}"</strong>? This will remove it from the Explore page and all search results.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-3 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-bold transition-all"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteConfirm}
                className="flex-1 py-3 rounded-full bg-error text-on-error hover:opacity-90 font-headline text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                {isDeleting ? (
                  <span>Deleting...</span>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">delete</span>
                    <span>Yes, Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

