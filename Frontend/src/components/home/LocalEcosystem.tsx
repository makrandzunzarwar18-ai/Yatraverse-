import React from 'react';
import { Link } from 'react-router-dom';

export const LocalEcosystem: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full">
      <div className="bg-surface-container-high rounded-3xl overflow-hidden relative p-8 lg:p-14 border border-outline-variant/30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display-hero text-headline-xl text-on-surface font-bold tracking-tight">
              Travel Better. <span className="text-primary">Support Local.</span>
            </h2>

            <p className="font-body-lg text-base text-on-surface-variant leading-relaxed">
              Over 68% of travel expenditure typically leaves the host destination community. Yatraverse connects you directly with family-run homestays, licensed village guides, and GI-tagged craft cooperatives so your journey enriches the lands you cherish.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2">
              <div>
                <p className="font-headline text-headline-lg text-primary font-bold">1,840+</p>
                <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">Local Homestays</p>
              </div>
              <div>
                <p className="font-headline text-headline-lg text-primary font-bold">520+</p>
                <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">Certified Village Guides</p>
              </div>
              <div>
                <p className="font-headline text-headline-lg text-primary font-bold">₹4.2 Cr</p>
                <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">Direct Host Earnings</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/list-business"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-on-primary font-headline text-sm font-bold hover:bg-primary-container transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">add_business</span>
                <span>List Your Business</span>
              </Link>
              <Link
                to="/experiences"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-surface-container-lowest text-on-surface font-headline text-sm font-bold hover:bg-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-lg">badge</span>
                <span>Explore Local Guides</span>
              </Link>
            </div>
          </div>

          {/* Right Card: Artisan Kalyan Singhji */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-surface-container-lowest p-3 border border-outline-variant/30">
              <img
                className="w-full h-80 rounded-2xl object-cover"
                alt="Traditional Indian potter Kalyan Singhji"
                loading="lazy"
                decoding="async"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKWt7LJkhDlR5RZlL3pxy74JGCLmx-j6SC8bB3O3PxVa_J0bRN66_CfvB8nw-HlH3MJ8Tb_tbtHXmwHAMjiz8zWcfiI0bgwqV0GGpe0iu0KVcMCjWBPVI6mW3SsbcobJgljSrZrwGMD2cwNnq4Ev1igGn1ZZrrIQcZPhuOTyRADJXX3LB6aClNWJyuFmwa_Jvhm99wzTHP57mKk385JwegP9bJhMF7R85J-Z72gKmrgaUDHcOQ8VBEqg"
              />
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-headline text-headline-sm text-on-surface font-bold">Kalyan Singhji</p>
                  <p className="font-body-sm text-xs text-on-surface-variant">Master Potter • Molela Terracotta, Rajsamand</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-headline font-bold">
                  GI Verified
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
