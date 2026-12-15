import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { adminService, DestinationFormData } from '../../services/adminService';

const AVAILABLE_CATEGORIES = [
  'Beaches & Coastal',
  'Nature & Scenic',
  'Adventure & Treks',
  'Local Food & Eats',
  'Heritage & Forts',
  'Spiritual & Wellness',
  'Photography',
  'Artisan Markets & Shopping',
  'Wildlife & Safaris',
  'Nightlife & Cafes',
  'Eco-Tourism',
  'Hill Station & Lakes'
];

const REGIONS = ['North', 'South', 'West', 'East', 'North-East', 'Islands'];

export const AdminDestinationFormPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(slug);

  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [isSlugManual, setIsSlugManual] = useState(false);
  const [state, setState] = useState('');
  const [region, setRegion] = useState('North');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [heroImage, setHeroImage] = useState('');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  const [startingBudgetInr, setStartingBudgetInr] = useState<number>(15000);
  const [recommendedDurationDays, setRecommendedDurationDays] = useState<number>(4);
  const [bestSeason, setBestSeason] = useState('October to March');
  const [categories, setCategories] = useState<string[]>(['Nature & Scenic']);
  const [isHiddenGem, setIsHiddenGem] = useState(false);
  const [rating, setRating] = useState<number>(4.8);
  const [reviewsCount, setReviewsCount] = useState<number>(120);
  const [verifiedGuidesCount, setVerifiedGuidesCount] = useState<number>(15);

  // Lists
  const [highlights, setHighlights] = useState<string[]>([]);
  const [newHighlight, setNewHighlight] = useState('');

  const [mustVisitAttractions, setMustVisitAttractions] = useState<
    { name: string; description: string; entry_fee_inr: number; recommended_time: string }[]
  >([]);
  const [attractionName, setAttractionName] = useState('');
  const [attractionDesc, setAttractionDesc] = useState('');
  const [attractionFee, setAttractionFee] = useState<number>(0);
  const [attractionTime, setAttractionTime] = useState('Morning');

  const [localFoodHighlights, setLocalFoodHighlights] = useState<string[]>([]);
  const [newFood, setNewFood] = useState('');

  const [hiddenSpots, setHiddenSpots] = useState<string[]>([]);
  const [newHiddenSpot, setNewHiddenSpot] = useState('');

  const [localCultureNote, setLocalCultureNote] = useState('');

  // Auto-slug generator
  useEffect(() => {
    if (!isSlugManual && !isEditMode) {
      const generated = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      setCustomSlug(generated);
    }
  }, [name, isSlugManual, isEditMode]);

  // Load existing destination in edit mode
  useEffect(() => {
    if (!isEditMode || !slug) return;

    const loadDestination = async () => {
      setLoading(true);
      setError(null);
      try {
        const dest = await adminService.getDestination(slug);
        if (dest) {
          setName(dest.name);
          setCustomSlug(dest.slug);
          setIsSlugManual(true);
          setState(dest.state);
          setRegion(dest.region);
          setTagline(dest.tagline);
          setDescription(dest.description);
          setHeroImage(dest.hero_image);
          setGalleryImages(dest.gallery_images || []);
          setStartingBudgetInr(dest.starting_budget_inr);
          setRecommendedDurationDays(dest.recommended_duration_days);
          setBestSeason(dest.best_season);
          setCategories(dest.categories || []);
          setIsHiddenGem(dest.is_hidden_gem);
          setRating(dest.rating || 4.8);
          setReviewsCount(dest.reviews_count || 0);
          setVerifiedGuidesCount(dest.verified_guides_count || 5);
          setHighlights(dest.highlights || []);
          setMustVisitAttractions(dest.must_visit_attractions || []);
          setLocalFoodHighlights(dest.local_food_highlights || []);
          setHiddenSpots(dest.hidden_spots || []);
          setLocalCultureNote(dest.local_culture_note || '');
        } else {
          setError(`Destination '${slug}' not found in database.`);
        }
      } catch (err: any) {
        setError(err?.message || 'Error fetching destination record.');
      } finally {
        setLoading(false);
      }
    };

    loadDestination();
  }, [slug, isEditMode]);

  const handleCategoryToggle = (cat: string) => {
    setCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handleAddGalleryImage = () => {
    if (newGalleryUrl.trim() && !galleryImages.includes(newGalleryUrl.trim())) {
      setGalleryImages(prev => [...prev, newGalleryUrl.trim()]);
      setNewGalleryUrl('');
    }
  };

  const handleAddHighlight = () => {
    if (newHighlight.trim() && !highlights.includes(newHighlight.trim())) {
      setHighlights(prev => [...prev, newHighlight.trim()]);
      setNewHighlight('');
    }
  };

  const handleAddAttraction = () => {
    if (!attractionName.trim()) return;
    setMustVisitAttractions(prev => [
      ...prev,
      {
        name: attractionName.trim(),
        description: attractionDesc.trim() || 'Key regional attraction and cultural landmark.',
        entry_fee_inr: attractionFee,
        recommended_time: attractionTime
      }
    ]);
    setAttractionName('');
    setAttractionDesc('');
    setAttractionFee(0);
  };

  const handleAddFood = () => {
    if (newFood.trim() && !localFoodHighlights.includes(newFood.trim())) {
      setLocalFoodHighlights(prev => [...prev, newFood.trim()]);
      setNewFood('');
    }
  };

  const handleAddHiddenSpot = () => {
    if (newHiddenSpot.trim() && !hiddenSpots.includes(newHiddenSpot.trim())) {
      setHiddenSpots(prev => [...prev, newHiddenSpot.trim()]);
      setNewHiddenSpot('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError('Please provide a destination name (at least 2 characters).');
      return;
    }
    if (!state.trim() || state.trim().length < 2) {
      setError('Please provide the destination state (at least 2 characters).');
      return;
    }
    if (!tagline.trim() || tagline.trim().length < 5) {
      setError('Please enter a descriptive tagline (at least 5 characters).');
      return;
    }
    if (!description.trim() || description.trim().length < 15) {
      setError('Please provide a comprehensive destination description (at least 15 characters).');
      return;
    }
    if (!heroImage.trim() || heroImage.trim().length < 5) {
      setError('Hero image URL is required (valid image URL).');
      return;
    }
    if (startingBudgetInr <= 0) {
      setError('Starting budget must be greater than 0.');
      return;
    }
    if (recommendedDurationDays < 1) {
      setError('Recommended duration must be at least 1 day.');
      return;
    }
    if (!bestSeason.trim() || bestSeason.trim().length < 3) {
      setError('Best season description must be at least 3 characters.');
      return;
    }

    setSubmitting(true);
    setError(null);
    setSuccess(null);

    const payload: DestinationFormData = {
      name: name.trim(),
      slug: customSlug.trim() || undefined,
      state: state.trim(),
      region,
      tagline: tagline.trim(),
      description: description.trim(),
      hero_image: heroImage.trim(),
      gallery_images: galleryImages,
      starting_budget_inr: Number(startingBudgetInr),
      recommended_duration_days: Number(recommendedDurationDays),
      best_season: bestSeason.trim(),
      categories,
      is_hidden_gem: isHiddenGem,
      rating: Number(rating),
      reviews_count: Number(reviewsCount),
      highlights,
      must_visit_attractions: mustVisitAttractions,
      local_food_highlights: localFoodHighlights,
      hidden_spots: hiddenSpots,
      local_culture_note: localCultureNote.trim(),
      verified_guides_count: Number(verifiedGuidesCount)
    };

    try {
      if (isEditMode && slug) {
        const res = await adminService.updateDestination(slug, payload);
        if (res.success) {
          setSuccess(`Destination "${name}" updated successfully.`);
          setTimeout(() => navigate('/admin/destinations'), 1200);
        } else {
          setError(res.error || 'Failed to update destination.');
        }
      } else {
        const res = await adminService.createDestination(payload);
        if (res.success) {
          setSuccess(`Destination "${name}" created successfully in MongoDB catalog.`);
          setTimeout(() => navigate('/admin/destinations'), 1200);
        } else {
          setError(res.error || 'Failed to create destination.');
        }
      }
    } catch (err: any) {
      setError(err?.message || 'Server error saving destination record.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center space-y-4">
        <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="font-headline text-sm font-semibold text-on-surface-variant">
          Loading destination record from database...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-surface-container">
        <div>
          <div className="flex items-center gap-2 text-xs font-headline text-on-surface-variant mb-1">
            <Link to="/admin/destinations" className="hover:text-primary">Destinations</Link>
            <span>/</span>
            <span>{isEditMode ? 'Edit Destination' : 'New Destination'}</span>
          </div>
          <h1 className="font-display-hero text-headline-md text-on-surface font-bold tracking-tight">
            {isEditMode ? `Edit Destination: ${name}` : 'Add New Indian Destination'}
          </h1>
        </div>

        <Link
          to="/admin/destinations"
          className="px-4 py-2 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-semibold self-start sm:self-auto transition-colors"
        >
          Cancel
        </Link>
      </div>

      {/* Notifications */}
      {success && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 font-headline text-xs font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-base">check_circle</span>
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-error-container text-on-error-container font-headline text-xs font-semibold flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
          {error.includes('log in again') && (
            <Link
              to="/admin/login"
              className="px-3 py-1.5 rounded-full bg-error text-white font-bold hover:opacity-90 self-start sm:self-auto transition-opacity text-center whitespace-nowrap"
            >
              Go to Login
            </Link>
          )}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* SECTION 1: Core Details */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-surface-container">
            <span className="material-symbols-outlined text-primary text-xl">info</span>
            <h2 className="font-headline text-base font-bold text-on-surface">
              1. Core Identification & Location
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Destination Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Kodaikanal & Palani Hills"
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
              />
            </div>

            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={customSlug}
                onChange={(e) => {
                  setCustomSlug(e.target.value);
                  setIsSlugManual(true);
                }}
                placeholder="kodaikanal-palani-hills"
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-mono"
              />
              <span className="text-[11px] text-on-surface-variant block mt-1">
                Route path: /destinations/<strong>{customSlug || 'slug'}</strong>
              </span>
            </div>

            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Indian State / UT *
              </label>
              <input
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="e.g. Tamil Nadu, Kerala, Meghalaya"
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
              />
            </div>

            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Geographic Region *
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none cursor-pointer font-medium"
              >
                {REGIONS.map(r => (
                  <option key={r} value={r}>{r} India</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
              Tagline *
            </label>
            <input
              type="text"
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="e.g. Sunlit shores, Portuguese heritage, and secret coastal coves"
              className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
            />
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
              Full Description *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Comprehensive travel overview highlighting authentic local experiences..."
              className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
            />
          </div>
        </div>

        {/* SECTION 2: Pricing, Duration & Seasonal Metrics */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-surface-container">
            <span className="material-symbols-outlined text-primary text-xl">payments</span>
            <h2 className="font-headline text-base font-bold text-on-surface">
              2. Budget & Seasonal Pacing
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Starting Budget (INR) *
              </label>
              <input
                type="number"
                required
                min={1000}
                value={startingBudgetInr}
                onChange={(e) => setStartingBudgetInr(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-semibold"
              />
            </div>

            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Recommended Duration (Days) *
              </label>
              <input
                type="number"
                required
                min={1}
                max={30}
                value={recommendedDurationDays}
                onChange={(e) => setRecommendedDurationDays(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-semibold"
              />
            </div>

            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Best Visiting Season *
              </label>
              <input
                type="text"
                required
                value={bestSeason}
                onChange={(e) => setBestSeason(e.target.value)}
                placeholder="e.g. October to March"
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Rating (1.0 to 5.0)
              </label>
              <input
                type="number"
                step="0.1"
                min="1.0"
                max="5.0"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Reviews Count
              </label>
              <input
                type="number"
                min={0}
                value={reviewsCount}
                onChange={(e) => setReviewsCount(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                Verified Guides Count
              </label>
              <input
                type="number"
                min={0}
                value={verifiedGuidesCount}
                onChange={(e) => setVerifiedGuidesCount(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: Visuals & Media */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-surface-container">
            <span className="material-symbols-outlined text-primary text-xl">image</span>
            <h2 className="font-headline text-base font-bold text-on-surface">
              3. Visuals & Media Assets
            </h2>
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
              Hero Image URL *
            </label>
            <input
              type="url"
              required
              value={heroImage}
              onChange={(e) => setHeroImage(e.target.value)}
              placeholder="https://images.unsplash.com/... or Google hosted image URL"
              className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-mono"
            />
            {heroImage && (
              <div className="mt-3 relative h-40 w-full sm:w-80 rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/20">
                <img
                  src={heroImage}
                  alt="Hero Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as any).src = 'https://placehold.co/600x400?text=Invalid+Image+URL'; }}
                />
                <span className="absolute bottom-2 left-2 bg-on-background/70 backdrop-blur-sm text-on-primary text-[10px] font-headline font-bold px-2 py-0.5 rounded-full">
                  Live Preview
                </span>
              </div>
            )}
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
              Gallery Images
            </label>
            <div className="flex items-center gap-2 mb-3">
              <input
                type="url"
                value={newGalleryUrl}
                onChange={(e) => setNewGalleryUrl(e.target.value)}
                placeholder="Add gallery image URL"
                className="flex-1 px-4 py-2 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={handleAddGalleryImage}
                className="px-4 py-2 rounded-2xl bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-bold"
              >
                Add Image
              </button>
            </div>

            {galleryImages.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="relative group w-20 h-20 rounded-xl overflow-hidden border border-outline-variant/30">
                    <img src={img} alt="Gallery" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setGalleryImages(prev => prev.filter((_, i) => i !== idx))}
                      className="absolute inset-0 bg-error/70 text-on-error opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* SECTION 4: Categories & Hidden Gem */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-surface-container">
            <span className="material-symbols-outlined text-primary text-xl">category</span>
            <h2 className="font-headline text-base font-bold text-on-surface">
              4. Categories & Special Designation
            </h2>
          </div>

          {/* Hidden Gem Switch */}
          <div className="p-4 rounded-2xl bg-surface-container-low flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-xl">auto_awesome</span>
              </div>
              <div>
                <p className="font-headline text-xs font-bold text-on-surface">Mark as Hidden Gem</p>
                <p className="font-body-sm text-[11px] text-on-surface-variant">Feature in uncrowded, pristine eco-tourism spotlights</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isHiddenGem}
                onChange={(e) => setIsHiddenGem(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
            </label>
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-2">
              Select Categories
            </label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_CATEGORIES.map(cat => {
                const isSelected = categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryToggle(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-headline font-semibold transition-all ${
                      isSelected
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container hover:bg-surface-variant text-on-surface'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* SECTION 5: Attractions Builder */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-surface-container">
            <span className="material-symbols-outlined text-primary text-xl">attractions</span>
            <h2 className="font-headline text-base font-bold text-on-surface">
              5. Must-Visit Attractions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-surface-container-low">
            <div className="sm:col-span-2">
              <input
                type="text"
                value={attractionName}
                onChange={(e) => setAttractionName(e.target.value)}
                placeholder="Attraction Name (e.g. Pillar Rocks)"
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs font-headline font-medium"
              />
            </div>
            <div>
              <input
                type="number"
                min={0}
                value={attractionFee}
                onChange={(e) => setAttractionFee(Number(e.target.value))}
                placeholder="Entry Fee in INR"
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs font-headline font-medium"
              />
            </div>
            <div className="sm:col-span-2">
              <input
                type="text"
                value={attractionDesc}
                onChange={(e) => setAttractionDesc(e.target.value)}
                placeholder="Brief attraction highlights..."
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs font-headline font-medium"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={attractionTime}
                onChange={(e) => setAttractionTime(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs font-headline font-medium"
              >
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening (Sunset)">Evening</option>
              </select>
              <button
                type="button"
                onClick={handleAddAttraction}
                className="px-4 py-2 rounded-xl bg-primary-container text-on-primary font-headline text-xs font-bold"
              >
                Add
              </button>
            </div>
          </div>

          {mustVisitAttractions.length > 0 && (
            <div className="space-y-2">
              {mustVisitAttractions.map((att, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-surface-container flex items-center justify-between text-xs">
                  <div>
                    <span className="font-headline font-bold text-on-surface">{att.name}</span>
                    <span className="text-secondary ml-2 font-mono">₹{att.entry_fee_inr} • {att.recommended_time}</span>
                    <p className="text-[11px] text-on-surface-variant">{att.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMustVisitAttractions(prev => prev.filter((_, i) => i !== idx))}
                    className="p-1 rounded text-error hover:bg-error-container/20"
                  >
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SECTION 6: Highlights & Culture */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-surface-container">
            <span className="material-symbols-outlined text-primary text-xl">hotel_class</span>
            <h2 className="font-headline text-base font-bold text-on-surface">
              6. Highlights & Cultural Notes
            </h2>
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
              Key Highlights (Chips)
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newHighlight}
                onChange={(e) => setNewHighlight(e.target.value)}
                placeholder="Add highlight (e.g. Fontainhas Latin Quarter walk)"
                className="flex-1 px-4 py-2 rounded-2xl bg-surface-container-low border border-outline-variant/30 text-xs font-headline"
              />
              <button
                type="button"
                onClick={handleAddHighlight}
                className="px-4 py-2 rounded-2xl bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-bold"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {highlights.map((h, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-surface-container text-on-surface text-xs font-headline flex items-center gap-1.5">
                  <span>{h}</span>
                  <button type="button" onClick={() => setHighlights(prev => prev.filter((_, idx) => idx !== i))}>
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
              Local Food Highlights
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newFood}
                onChange={(e) => setNewFood(e.target.value)}
                placeholder="Regional dish (e.g. Goan Fish Curry Thali)"
                className="flex-1 px-4 py-2 rounded-2xl bg-surface-container-low border border-outline-variant/30 text-xs font-headline"
              />
              <button
                type="button"
                onClick={handleAddFood}
                className="px-4 py-2 rounded-2xl bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-bold"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {localFoodHighlights.map((f, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-surface-container text-on-surface text-xs font-headline flex items-center gap-1.5">
                  <span>{f}</span>
                  <button type="button" onClick={() => setLocalFoodHighlights(prev => prev.filter((_, idx) => idx !== i))}>
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
              Hidden Spots & Secret Viewpoints
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newHiddenSpot}
                onChange={(e) => setNewHiddenSpot(e.target.value)}
                placeholder="Secret spot (e.g. Untouched freshwater lagoon at Cola Beach)"
                className="flex-1 px-4 py-2 rounded-2xl bg-surface-container-low border border-outline-variant/30 text-xs font-headline"
              />
              <button
                type="button"
                onClick={handleAddHiddenSpot}
                className="px-4 py-2 rounded-2xl bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-bold"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {hiddenSpots.map((s, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-surface-container text-on-surface text-xs font-headline flex items-center gap-1.5">
                  <span>{s}</span>
                  <button type="button" onClick={() => setHiddenSpots(prev => prev.filter((_, idx) => idx !== i))}>
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-headline text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
              Local Culture & Etiquette Note
            </label>
            <textarea
              rows={2}
              value={localCultureNote}
              onChange={(e) => setLocalCultureNote(e.target.value)}
              placeholder="e.g. Respect peaceful siesta hours between 1:30 PM and 4 PM in residential heritage villages."
              className="w-full px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 font-headline text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
            />
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <Link
            to="/admin/destinations"
            className="px-6 py-3 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface font-headline text-xs font-bold transition-all"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-headline text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Saving to MongoDB...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-base">save</span>
                <span>{isEditMode ? 'Update Destination' : 'Save & Publish Destination'}</span>
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
};

