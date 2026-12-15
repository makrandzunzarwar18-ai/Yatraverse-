import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { QuickPlannerWidget } from '../components/home/QuickPlannerWidget';
import { PopularDestinations } from '../components/home/PopularDestinations';
import { HiddenGemsBento } from '../components/home/HiddenGemsBento';
import { HowItWorks } from '../components/home/HowItWorks';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { LocalEcosystem } from '../components/home/LocalEcosystem';
import { Testimonials } from '../components/home/Testimonials';
import { FinalCta } from '../components/home/FinalCta';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <QuickPlannerWidget />
      <PopularDestinations />
      <HiddenGemsBento />
      <HowItWorks />
      <WhyChooseUs />
      <LocalEcosystem />
      <Testimonials />
      <FinalCta />
    </div>
  );
};
