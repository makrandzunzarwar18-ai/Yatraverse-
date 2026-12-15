import React, { useState } from 'react';
import { businessService } from '../services/businessService';
import { BusinessListingSubmission } from '../types/business';

export const ListBusinessPage: React.FC = () => {
  const [formData, setFormData] = useState<BusinessListingSubmission>({
    business_name: '',
    contact_person: '',
    category: 'Homestay / Hotel',
    city_or_district: '',
    state: '',
    email: '',
    contact_number: '',
    description: '',
    website_or_social: '',
    gi_tagged_or_certified: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await businessService.submitListing(formData);
      setIsSubmitting(false);
      setSubmittedMessage(response.message || 'Your listing has been submitted successfully for verification!');
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMessage(err.message || 'Failed to submit listing. Please verify your connection.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-12 py-12 w-full">
      
      {/* Intro Header */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-headline text-xs font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-base">storefront</span>
          <span>Community Tourism Onboarding</span>
        </div>

        <h1 className="font-display-hero text-headline-lg lg:text-headline-xl text-on-surface font-bold tracking-tight">
          List Your Local Business on Yatraverse
        </h1>

        <p className="font-body-lg text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
          Gain direct visibility with travellers planning personalized, authentic journeys across India. 100% free onboarding. No platform commissions.
        </p>
      </div>

      {submittedMessage ? (
        <div className="bg-surface-container-lowest p-10 rounded-3xl shadow-sm border border-outline-variant/20 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-3xl">verified</span>
          </div>
          <h2 className="font-headline text-headline-sm text-on-surface font-bold">Application Received</h2>
          <p className="font-body-md text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
            {submittedMessage}
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmittedMessage(null);
              setFormData({
                business_name: '',
                contact_person: '',
                category: 'Homestay / Hotel',
                city_or_district: '',
                state: '',
                email: '',
                contact_number: '',
                description: '',
                website_or_social: '',
                gi_tagged_or_certified: false
              });
            }}
            className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-headline text-xs font-bold shadow-sm"
          >
            Submit Another Listing
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-surface-container-lowest p-8 lg:p-10 rounded-3xl shadow-sm border border-outline-variant/20 space-y-8">
          
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-error-container text-on-error-container font-headline text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="font-headline text-sm font-bold text-on-surface uppercase tracking-wider">
              1. Business Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                  Business / Homestay / Workshop Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.business_name}
                  onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                  placeholder="e.g. Pine Ridge Homestay"
                  className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
                />
              </div>

              <div>
                <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                  Primary Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold cursor-pointer"
                >
                  <option value="Homestay / Hotel">Homestay / Local Stay</option>
                  <option value="Local Tour Guide">Certified Native Guide</option>
                  <option value="Handicraft & Artisan">Handicraft & Artisan Studio</option>
                  <option value="Regional Eatery">Traditional Eatery / Thali Canteen</option>
                  <option value="Adventure Activity Provider">Adventure / Kayak / Trekking</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-surface-container">
            <h3 className="font-headline text-sm font-bold text-on-surface uppercase tracking-wider">
              2. Location & Geographic Reach
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                  City, District, or Valley *
                </label>
                <input
                  type="text"
                  required
                  value={formData.city_or_district}
                  onChange={(e) => setFormData({ ...formData, city_or_district: e.target.value })}
                  placeholder="e.g. Ziro, Arunachal Pradesh"
                  className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
                />
              </div>

              <div>
                <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                  State / Union Territory *
                </label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="e.g. Arunachal Pradesh"
                  className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-surface-container">
            <h3 className="font-headline text-sm font-bold text-on-surface uppercase tracking-wider">
              3. Contact Person & Verification Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                  Owner or Point of Contact *
                </label>
                <input
                  type="text"
                  required
                  value={formData.contact_person}
                  onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                  placeholder="e.g. Tenzing Norbu"
                  className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
                />
              </div>

              <div>
                <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                  Contact Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.contact_number}
                  onChange={(e) => setFormData({ ...formData, contact_number: e.target.value })}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
                />
              </div>

              <div>
                <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. contact@pineridge.in"
                  className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
                />
              </div>

              <div>
                <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                  Website or Social Media Link (Optional)
                </label>
                <input
                  type="url"
                  value={formData.website_or_social}
                  onChange={(e) => setFormData({ ...formData, website_or_social: e.target.value })}
                  placeholder="https://instagram.com/..."
                  className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                Description of Services & Authentic Heritage *
              </label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Tell us what makes your stay, guided walk, or artisan craft special..."
                className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
            </div>

            <label className="flex items-center gap-2 cursor-pointer pt-2">
              <input
                type="checkbox"
                checked={formData.gi_tagged_or_certified}
                onChange={(e) => setFormData({ ...formData, gi_tagged_or_certified: e.target.checked })}
                className="rounded text-primary accent-primary"
              />
              <span className="font-headline text-xs text-on-surface font-semibold">
                Our business holds a GI certification, state tourism license, or craft heritage recognition.
              </span>
            </label>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">send</span>
              <span>{isSubmitting ? 'Submitting Application...' : 'Submit Listing for Verification'}</span>
            </button>
          </div>

        </form>
      )}

    </div>
  );
};
