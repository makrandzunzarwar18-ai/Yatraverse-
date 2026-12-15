import React from 'react';
import { Link } from 'react-router-dom';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-surface-container-low pt-8 pb-20 lg:pt-14 lg:pb-28">
      {/* Ambient background glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl transform-gpu pointer-events-none"></div>
      <div className="absolute top-1/2 -left-36 w-80 h-80 rounded-full bg-secondary-fixed/40 blur-3xl transform-gpu pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Column: Editorial Text */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            <h1 className="font-display-hero text-headline-xl lg:text-display-hero text-on-surface tracking-tight leading-tight">
              Your Next{' '}
              <span className="text-primary underline decoration-primary-fixed decoration-wavy decoration-2 underline-offset-8">
                Adventure
              </span>{' '}
              Starts Here.
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
              Discover extraordinary places, plan smarter journeys, and experience India your way with hyper-personalized AI itineraries, local secrets, and real-time budget optimization.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/plan-a-trip"
                className="inline-flex items-center gap-3 bg-primary text-on-primary font-headline text-label-lg px-7 py-3.5 rounded-full shadow-lg shadow-primary/20 hover:bg-primary-container transition-all group font-semibold"
              >
                <span>Plan My Trip</span>
                <span className="w-7 h-7 rounded-full bg-on-primary/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2.5 bg-surface-container-lowest text-on-surface font-headline text-label-lg px-6 py-3.5 rounded-full shadow-sm hover:bg-surface-container transition-colors font-semibold"
              >
                <span className="material-symbols-outlined text-primary text-xl">play_circle</span>
                <span>Explore Destinations</span>
              </Link>
            </div>

            {/* Trust Badges & Avatars */}
            <div className="pt-4 flex flex-wrap items-center gap-6">
              <div className="flex -space-x-3 items-center">
                <img
                  className="w-11 h-11 rounded-full object-cover shadow-sm bg-surface-variant border-2 border-surface-container-lowest"
                  alt="Traveler"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUbsI9DaDne3OJ63enzaL4UiNMAOswj5y4qcvlfOcJ0fx94mhPc5Tm03yrpzYa-3QFZl-1htXKjdl5ZIv9M-6KKnCALus7PtSE3Ord4YT3a0i92sbSs-Gar_emtJguukCoTu5bzGfk1ka--FmHTCNs-t3o6To2vY9zxxQqeu3rQWBFuNrf9-84HSno7e_kp-PIZQ7UWfcr-q7-oyLvT-VJFGNgyIjFR_sOduxm291PJv3IU_ckeHSS7w"
                />
                <img
                  className="w-11 h-11 rounded-full object-cover shadow-sm bg-surface-variant border-2 border-surface-container-lowest"
                  alt="Trekker"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxUqhf5YFe8QEsAgFPVICtsSvpfpVOhwoFqeZlwdws-GtrIgFcZkwDBA9PyfjKm3u0XzCrJcP8yPJXDB0vLdTr8YRX1v9Jd7SYIRrIACkX-FXlwJV_FBuYAS1Ji57K3CLQ314_P6qJbwSf6YUm-ShhCo28vMbGVbZPO0-ZAk08e_1Psu-WdeRtPFT2xn_MBIX4-uwcma9noy034LqC95PYdo0_-YiyTRfP6dH_r0QuMFfRrPFObrec2A"
                />
                <img
                  className="w-11 h-11 rounded-full object-cover shadow-sm bg-surface-variant border-2 border-surface-container-lowest"
                  alt="Explorer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwUUg1vXeRkToUzZwuOccOWYbIif89YojEVo0KE7DOxRpF-rDIC-BodD4NyWLddoWU3OrA5A9tC40bwvMa-3qhT7CVz4vkd0dxyVLu-QEAhEpcAyxKypiIwV3b4EZIpUChlZ6fL7gw3mLavlpJIygRmJg7UMKzNgZq8Ty1WsOc47iQifBm8HKXrwP93GdoBADXxNostswRbkv9z3PvyT0w0JDIe0JJfd8Ga77AtGRULmX3r1glFHVHyg"
                />
                <div className="w-11 h-11 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-headline text-label-sm shadow-sm font-bold border-2 border-surface-container-lowest">
                  10k+
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-primary">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
                  <span className="font-headline text-label-sm text-on-surface ml-1 font-bold">4.9/5</span>
                </div>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  Personalized journeys • Smarter budgets • 10,000+ happy explorers
                </p>
              </div>
            </div>
          </div>

          {/* Hero Right Column: Layered Visual Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full h-[480px]">
              {/* Main large image */}
              <div className="absolute inset-y-0 right-0 w-4/5 h-[440px] rounded-3xl overflow-hidden shadow-2xl bg-surface-container">
                <img
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  alt="Pangong Tso Ladakh"
                  decoding="async"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxjWdTfgETd1t7FWbg9UlR-mkSsRk8ynr23bLJqGsdEdmAfFSqsf0VNtnulz5jkwf7ZooC1ffUanwcUhNzxS5wncgWb2n19GrUqmoGJXHfsJWKH86W1AHSU_jDnpZGNSU7_DiWSpO0cmMP_Y9XRqZF7KVC0xNlZPNmRymP0i1YBjy0awl62vsDWw_qlnJ3I5ptCQ5zx1bvkX8t3NowpUp8fTd_I8b_WbEuKNlKjNJXgcjj04B1pjmCaw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-on-primary">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-headline font-bold uppercase tracking-wider mb-1.5">
                    Pangong Tso • Ladakh
                  </span>
                  <p className="font-headline text-headline-sm leading-tight text-on-primary font-bold">
                    High altitude alpine bliss
                  </p>
                </div>
              </div>

              {/* Overlapping Offset Card: Munnar */}
              <div className="absolute -bottom-4 left-0 w-3/5 h-64 rounded-2xl overflow-hidden shadow-2xl bg-surface-container-lowest p-2">
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="Munnar Kerala"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpXM6_aYOoK8ymvksBPpIt2Kt8wnZkMsgR88Yf1j0i39ZfidF4qM3ZG-VqvSynaA3cFRa8XDL7Cwz17lp1MSmXotNwZL3dTdWfe9U42cKcXMzR6xfud75ONmnke55EVUhQ77xbb3cF92UsbrjICCmuJtO45N1PdQliaRLO08lTMklxdC0qvMd90PZ8o0oedLxlILQRWGEuPMcEB1ULMrmIlGRA8G5kZHNqRwssWkcdFae_elpXuYmNKg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-on-primary">
                    <span className="text-xs font-headline font-semibold text-primary-fixed">Munnar Valleys</span>
                    <p className="text-xs text-on-primary/90 font-body-sm">5D / 4N • ₹14,200</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
