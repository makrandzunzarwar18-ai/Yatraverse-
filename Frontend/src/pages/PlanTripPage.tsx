import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { TripPlanRequest, TravelerType, TravelStyle, Itinerary } from '../types/itinerary';
import { itineraryService } from '../services/itineraryService';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { useSmoothScroll } from '../components/layout/SmoothScrollProvider';

export const PlanTripPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { scrollTo, lenis } = useSmoothScroll();

  // Wizard Step (1 to 5)
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const initialTypeParam = searchParams.get('type') as TravelerType | null;
  const initialType: TravelerType | null = initialTypeParam || 'couple';
  const [destination, setDestination] = useState(searchParams.get('dest') || 'Goa & Konkan Coast');
  const [departureCity, setDepartureCity] = useState('');
  const [budgetInr, setBudgetInr] = useState(Number(searchParams.get('budget')) || 25000);
  const [durationDays, setDurationDays] = useState(Number(searchParams.get('days')) || 5);
  const [travellerType, setTravellerType] = useState<TravelerType | null>(initialType);
  const [isManualType, setIsManualType] = useState<boolean>(initialTypeParam === 'friends' || initialTypeParam === 'family');
  const [adultsCount, setAdultsCount] = useState(
    initialType === 'solo' ? 1 : 2
  );
  const [childrenCount, setChildrenCount] = useState(
    initialType === 'family' && initialTypeParam ? 1 : 0
  );
  const [infantsCount, setInfantsCount] = useState(0);

  const totalTravelers = adultsCount + childrenCount + infantsCount;
  const [travelStyle, setTravelStyle] = useState<TravelStyle>('balanced');
  const [interests, setInterests] = useState<string[]>([]);
  const [prioritizePeaceful, setPrioritizePeaceful] = useState(false);
  const [includeLocalFood, setIncludeLocalFood] = useState(false);
  const [addHiking, setAddHiking] = useState(false);
  const [supportHomestays, setSupportHomestays] = useState(false);
  const [customWishes, setCustomWishes] = useState('');

  // Generation & Loading state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const availableInterests = [
    { id: 'Nature & Scenic', icon: 'forest', desc: 'Valleys, ghats & waterfalls' },
    { id: 'Adventure & Treks', icon: 'hiking', desc: 'Peak trails & rafting' },
    { id: 'Hidden Gems', icon: 'explore_nearby', desc: 'Unmarked secret vistas' },
    { id: 'Local Food & Eats', icon: 'restaurant', desc: 'Street flavors & thalis' },
    { id: 'Heritage & Forts', icon: 'castle', desc: 'Centuries of dynasties' },
    { id: 'Beaches & Coastal', icon: 'waves', desc: 'Shacks, cliffs & tides' },
    { id: 'Artisan Markets & Shopping', icon: 'shopping_bag', desc: 'Handloom & pottery' },
    { id: 'Wildlife & Safaris', icon: 'pets', desc: 'Jungle sanctuaries' },
    { id: 'Photography', icon: 'photo_camera', desc: 'Golden hour lookouts' },
    { id: 'Spiritual & Wellness', icon: 'spa', desc: 'Yoga, ghats & silence' },
    { id: 'Nightlife & Cafes', icon: 'nightlife', desc: 'Indie live music & brews' },
    { id: 'Eco-Tourism', icon: 'cottage', desc: 'Orchard farms & stays' },
  ];

  const generationStages = [
    'Understanding your travel preferences & pacing...',
    'Analyzing regional transit times & terrain conditions...',
    'Synthesizing day-by-day activities & hidden gems...',
    'Calculating transparent INR budget breakdown with 10% contingency buffer...'
  ];

  // Nights count calculation: Nights = Days - 1, 1 Day = 0 Nights
  const nightsCount = Math.max(0, durationDays - 1);
  const durationDaysNightsLabel = `${durationDays} ${durationDays === 1 ? 'Day' : 'Days'} / ${nightsCount} ${nightsCount === 1 ? 'Night' : 'Nights'}`;

  // Deterministic traveler type selection logic conforming to Yatraverse business rules
  const determineTravelerType = (
    adults: number,
    children: number,
    infants: number,
    currentType: TravelerType | null,
    isManual: boolean
  ): { type: TravelerType | null; isManual: boolean } => {
    const total = adults + children + infants;

    // 1. Zero traveler condition: Remove any selection, clear manual flag
    if (total === 0) {
      return { type: null, isManual: false };
    }

    // 2. Preserve valid manual selection if conditions remain valid
    if (isManual && currentType) {
      if (currentType === 'solo' && adults === 1 && children === 0 && infants === 0) {
        return { type: 'solo', isManual: true };
      }
      if (currentType === 'couple' && adults === 2 && children === 0 && infants === 0) {
        return { type: 'couple', isManual: true };
      }
      if (currentType === 'family' && total >= 2) {
        return { type: 'family', isManual: true };
      }
      if (currentType === 'friends' && total >= 2) {
        return { type: 'friends', isManual: true };
      }
    }

    // 3. Automatic classification rules:
    // 1 adult, 0 children, 0 infants -> Automatically select Solo Traveler
    if (adults === 1 && children === 0 && infants === 0) {
      return { type: 'solo', isManual: false };
    }

    // 2 adults, 0 children, 0 infants -> Automatically select Couple
    if (adults === 2 && children === 0 && infants === 0) {
      return { type: 'couple', isManual: false };
    }

    // If children or infants are present -> Suggest Family with Kids
    if (children > 0 || infants > 0) {
      return { type: 'family', isManual: false };
    }

    // 3 or more adults without children or infants:
    // Do NOT automatically select Friends / Group. Allow the user to select their actual travel type.
    if (adults >= 3 && children === 0 && infants === 0) {
      return { type: null, isManual: false };
    }

    return { type: null, isManual: false };
  };

  // Handle manual traveler dynamics selection
  const handleSelectTravelerType = (type: TravelerType) => {
    if (totalTravelers === 0) return;

    setTravellerType(type);
    setIsManualType(true);

    // If user clicks a specific category that implies standard count minimums:
    if (type === 'solo') {
      if (adultsCount !== 1 || childrenCount !== 0 || infantsCount !== 0) {
        setAdultsCount(1);
        setChildrenCount(0);
        setInfantsCount(0);
      }
    } else if (type === 'couple') {
      if (adultsCount !== 2 || childrenCount !== 0 || infantsCount !== 0) {
        setAdultsCount(2);
        setChildrenCount(0);
        setInfantsCount(0);
      }
    } else if (type === 'family') {
      // If total travelers is less than 2, provide at least 2 travelers for a family
      if (totalTravelers < 2) {
        setAdultsCount(prev => (prev < 1 ? 2 : prev));
        setChildrenCount(prev => (prev < 1 ? 1 : prev));
      }
    } else if (type === 'friends') {
      // If total travelers is less than 2, provide at least 2 travelers for friends/group
      if (totalTravelers < 2) {
        setAdultsCount(2);
      }
    }
  };

  // Independent counter handlers for each category (Adults, Children, Infants)
  const handleAdultsChange = (delta: number) => {
    const nextAdults = Math.max(0, adultsCount + delta);
    setAdultsCount(nextAdults);
    const { type, isManual } = determineTravelerType(nextAdults, childrenCount, infantsCount, travellerType, isManualType);
    setTravellerType(type);
    setIsManualType(isManual);
  };

  const handleChildrenChange = (delta: number) => {
    const nextChildren = Math.max(0, childrenCount + delta);
    setChildrenCount(nextChildren);
    const { type, isManual } = determineTravelerType(adultsCount, nextChildren, infantsCount, travellerType, isManualType);
    setTravellerType(type);
    setIsManualType(isManual);
  };

  const handleInfantsChange = (delta: number) => {
    const nextInfants = Math.max(0, infantsCount + delta);
    setInfantsCount(nextInfants);
    const { type, isManual } = determineTravelerType(adultsCount, childrenCount, nextInfants, travellerType, isManualType);
    setTravellerType(type);
    setIsManualType(isManual);
  };

  // Toggle interest
  const toggleInterest = (interestName: string) => {
    setInterests(prev =>
      prev.includes(interestName) ? prev.filter(i => i !== interestName) : [...prev, interestName]
    );
  };

  // Find active destination hero thumbnail
  const activeDestObj = DESTINATIONS_DATA.find(d => 
    destination.toLowerCase().includes(d.name.toLowerCase()) || 
    d.name.toLowerCase().includes(destination.toLowerCase())
  ) || DESTINATIONS_DATA[0];

  const handleNextStep = () => {
    if (currentStep === 1 && !destination.trim()) {
      setErrorMessage('Please provide a destination name.');
      return;
    }
    if (currentStep === 2) {
      if (totalTravelers < 1) {
        setErrorMessage('Please select at least 1 traveler before proceeding.');
        return;
      }
      if (!travellerType) {
        setErrorMessage('Please select your Traveler Dynamics (e.g. Family with Kids or Friends / Group).');
        return;
      }
    }
    setErrorMessage(null);
    setCurrentStep(prev => Math.min(5, prev + 1));
    scrollTo(0, { duration: 0.6 });
  };

  const handlePrevStep = () => {
    setErrorMessage(null);
    setCurrentStep(prev => Math.max(1, prev - 1));
    scrollTo(0, { duration: 0.6 });
  };

  useEffect(() => {
    if (!lenis) return;
    if (isGenerating) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [isGenerating, lenis]);

  // Trigger AI generation
  const handleGenerateItinerary = async () => {
    if (isGenerating) return; // Prevent duplicate concurrent requests

    if (!destination.trim()) {
      setErrorMessage('Please specify a destination before generating your itinerary.');
      setCurrentStep(1);
      return;
    }

    if (totalTravelers < 1) {
      setErrorMessage('Please add at least 1 traveler before generating.');
      setCurrentStep(2);
      return;
    }

    if (!travellerType) {
      setErrorMessage('Please select your Traveler Dynamics before generating.');
      setCurrentStep(2);
      return;
    }

    if (durationDays < 1) {
      setErrorMessage('Trip duration must be at least 1 day.');
      setCurrentStep(2);
      return;
    }

    if (budgetInr < 1000) {
      setErrorMessage('Please enter a realistic target budget (minimum ₹1,000).');
      setCurrentStep(2);
      return;
    }

    setIsGenerating(true);
    setGenerationStage(0);
    setErrorMessage(null);

    const timer1 = setTimeout(() => setGenerationStage(1), 700);
    const timer2 = setTimeout(() => setGenerationStage(2), 1500);
    const timer3 = setTimeout(() => setGenerationStage(3), 2300);

    const req: TripPlanRequest = {
      destination: destination.trim(),
      budget_inr: budgetInr,
      budget_scope: 'group_total',
      currency: 'INR',
      duration_days: durationDays,
      traveller_count: totalTravelers,
      adults_count: adultsCount,
      children_count: childrenCount,
      infants_count: infantsCount,
      traveller_type: travellerType as TravelerType,
      interests,
      travel_style: travelStyle,
      departure_city: departureCity?.trim() || undefined,
      custom_preferences: customWishes?.trim() || undefined,
      prioritize_peaceful: prioritizePeaceful,
      include_local_food: includeLocalFood,
      add_hiking: addHiking,
      support_homestays: supportHomestays
    };

    try {
      const result = await itineraryService.generateItinerary(req);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      setIsGenerating(false);

      // Navigate to Itinerary View
      navigate(`/itinerary/${result.itinerary.id}`);
    } catch (err: any) {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      setIsGenerating(false);
      setErrorMessage(err.message || 'Generation encountered an error. Please retry.');
    }
  };

  return (
    <div className="flex flex-col w-full bg-surface pb-24 min-h-screen">
      
      {/* Dynamic Glow Underlay */}
      <div className="relative w-full overflow-x-clip">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1000px] h-[360px] bg-gradient-to-b from-primary-fixed/30 via-surface-container/20 to-transparent blur-3xl transform-gpu pointer-events-none -z-0"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12">
          
          {/* Top Title & Value Proposition */}
          <div className="max-w-3xl mb-10">
            <h1 className="font-display-hero text-headline-xl lg:text-display-hero text-on-surface tracking-tight mb-3 font-bold">
              Plan Your Personalized Travel Itinerary
            </h1>
            <p className="font-body-lg text-base lg:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Let Yatraverse AI craft a day-by-day route, transparent INR budget breakdown, and authentic local experiences in seconds.
            </p>
          </div>

          {/* 5-Step Progress Stepper */}
          <div className="mb-14">
            <div className="bg-surface-container-lowest p-5 sm:p-7 rounded-3xl shadow-sm border border-outline-variant/20">
              <div className="relative">
                {/* Connecting Track */}
                <div className="hidden md:block absolute top-1/2 left-8 right-8 -translate-y-1/2 h-1 bg-surface-container rounded-full -z-0">
                  <div
                    className="h-full bg-primary-container rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
                  ></div>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 relative z-10">
                  {[
                    { step: 1, label: 'Destination', icon: 'location_on' },
                    { step: 2, label: 'Trip Details', icon: 'calendar_today' },
                    { step: 3, label: 'Interests', icon: 'interests' },
                    { step: 4, label: 'Preferences', icon: 'tune' },
                    { step: 5, label: 'Generate', icon: 'bolt' },
                  ].map(s => {
                    const isCompleted = currentStep > s.step;
                    const isActive = currentStep === s.step;
                    return (
                      <div
                        key={s.step}
                        onClick={() => {
                          if (currentStep > s.step) setCurrentStep(s.step);
                        }}
                        className={`flex items-center md:flex-col md:items-center gap-3.5 ${
                          isCompleted ? 'cursor-pointer group' : ''
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm transition-all ${
                            isCompleted
                              ? 'bg-primary-container text-on-primary group-hover:scale-105'
                              : isActive
                              ? 'bg-primary text-on-primary ring-4 ring-primary-fixed/60 font-bold'
                              : 'bg-surface-container text-on-surface-variant opacity-60'
                          }`}
                        >
                          {isCompleted ? (
                            <span className="material-symbols-outlined text-lg font-bold">check</span>
                          ) : (
                            <span className="font-headline text-xs font-bold">0{s.step}</span>
                          )}
                        </div>
                        <div className="md:text-center">
                          <span className={`block font-headline text-xs uppercase tracking-wider ${
                            isActive ? 'text-primary font-bold' : 'text-on-surface-variant'
                          }`}>
                            Step 0{s.step}
                          </span>
                          <span className={`font-headline text-xs sm:text-sm ${
                            isActive ? 'text-primary font-bold' : 'text-on-surface'
                          }`}>
                            {s.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
          </div>

          {/* Main 2-Column Wizard Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Form Area (8 Cols) */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {errorMessage && (
                <div className="p-4 rounded-2xl bg-error-container text-on-error-container font-headline text-xs sm:text-sm flex items-center justify-between gap-3 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">error</span>
                    <span>{errorMessage}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleGenerateItinerary}
                      disabled={isGenerating}
                      className="px-3 py-1 rounded-full bg-on-error-container text-error-container font-headline text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Retry
                    </button>
                    <button
                      type="button"
                      onClick={() => setErrorMessage(null)}
                      className="text-on-error-container hover:opacity-75 transition-opacity cursor-pointer"
                      aria-label="Dismiss error"
                    >
                      <span className="material-symbols-outlined text-base">close</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 1: DESTINATION */}
              {currentStep === 1 && (
                <div className="bg-surface-container-lowest p-6 sm:p-9 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
                  <div>
                    <h2 className="font-headline text-headline-md text-on-surface font-bold">
                      Where do you wish to explore?
                    </h2>
                    <p className="font-body-md text-sm text-on-surface-variant mt-1">
                      Choose a popular Indian region or type any town, valley, or national park.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold mb-1.5">
                        Destination Name
                      </label>
                      <input
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Goa, Leh Ladakh, Munnar, Varanasi..."
                        className="w-full p-4 rounded-2xl bg-surface-container-low font-headline text-base font-semibold text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold mb-1.5">
                        Departure City / Starting Point (Optional)
                      </label>
                      <input
                        type="text"
                        value={departureCity}
                        onChange={(e) => setDepartureCity(e.target.value)}
                        placeholder="e.g. Mumbai, New Delhi, Bengaluru, Pune..."
                        className="w-full p-4 rounded-2xl bg-surface-container-low font-headline text-sm font-semibold text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    {/* Quick Selection Chips */}
                    <div className="pt-2">
                      <span className="font-headline text-xs text-on-surface-variant uppercase tracking-wider block mb-2 font-bold">
                        Popular Suggestions:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {['Goa & Konkan Coast', 'Ladakh & Pangong Tso', 'Munnar & Western Ghats', 'Varanasi', 'Meghalaya & Dawki', 'Ziro Valley', 'Chopta Meadows', 'Gandikota Gorge'].map(dName => (
                          <button
                            key={dName}
                            type="button"
                            onClick={() => setDestination(dName)}
                            className={`px-3 py-1.5 rounded-full font-headline text-xs transition-colors ${
                              destination === dName
                                ? 'bg-primary-container text-on-primary font-bold'
                                : 'bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold'
                            }`}
                          >
                            {dName}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: TRIP DETAILS */}
              {currentStep === 2 && (
                <div className="bg-surface-container-lowest p-6 sm:p-9 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
                  <div>
                    <h2 className="font-headline text-headline-md text-on-surface font-bold">
                      Set Duration, Group & Budget
                    </h2>
                    <p className="font-body-md text-sm text-on-surface-variant mt-1">
                      Our planner balances stays, transit, and buffer funds around your target INR budget.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Duration Days & Nights */}
                    <div>
                      <label className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold mb-1.5">
                        TRIP DURATION (DAYS & NIGHTS)
                      </label>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setDurationDays(prev => Math.max(1, prev - 1))}
                          className="w-12 h-12 rounded-2xl bg-surface-container text-primary font-bold text-xl flex items-center justify-center hover:bg-surface-container-high transition-colors"
                        >
                          -
                        </button>
                        <div className="min-w-[130px] text-center">
                          <span className="font-headline text-lg sm:text-xl font-bold text-on-surface block leading-tight">
                            {durationDays} {durationDays === 1 ? 'Day' : 'Days'}
                          </span>
                          <span className="font-headline text-xs font-semibold text-primary block mt-0.5">
                            {nightsCount} {nightsCount === 1 ? 'Night' : 'Nights'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDurationDays(prev => prev + 1)}
                          className="w-12 h-12 rounded-2xl bg-surface-container text-primary font-bold text-xl flex items-center justify-center hover:bg-surface-container-high transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Number of Travelers (3 Categories: Adults, Children, Infants) */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold">
                          NUMBER OF TRAVELERS
                        </label>
                        <span className="font-headline text-xs font-bold text-primary bg-primary-fixed/60 px-2.5 py-0.5 rounded-full">
                          Total: {totalTravelers} {totalTravelers === 1 ? 'Traveler' : 'Travelers'}
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-3.5">
                        {/* 1. Adults */}
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span className="font-headline font-bold text-on-surface text-sm sm:text-base">Adults</span>
                            <span className="font-headline text-xs sm:text-sm text-secondary font-medium">(Age 13–99)</span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleAdultsChange(-1)}
                              disabled={adultsCount <= 0}
                              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center hover:bg-primary-container disabled:opacity-25 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95"
                              aria-label="Decrease Adults"
                            >
                              -
                            </button>
                            <span className="font-headline text-base sm:text-lg font-bold text-on-surface min-w-[28px] text-center select-none">
                              {adultsCount}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleAdultsChange(1)}
                              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center hover:bg-primary-container transition-all shadow-sm active:scale-95"
                              aria-label="Increase Adults"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* 2. Children */}
                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant/15">
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span className="font-headline font-bold text-on-surface text-sm sm:text-base">Children</span>
                            <span className="font-headline text-xs sm:text-sm text-secondary font-medium">(Age 3–12)</span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleChildrenChange(-1)}
                              disabled={childrenCount <= 0}
                              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center hover:bg-primary-container disabled:opacity-25 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95"
                              aria-label="Decrease Children"
                            >
                              -
                            </button>
                            <span className="font-headline text-base sm:text-lg font-bold text-on-surface min-w-[28px] text-center select-none">
                              {childrenCount}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleChildrenChange(1)}
                              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center hover:bg-primary-container transition-all shadow-sm active:scale-95"
                              aria-label="Increase Children"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* 3. Infants */}
                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant/15">
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span className="font-headline font-bold text-on-surface text-sm sm:text-base">Infants</span>
                            <span className="font-headline text-xs sm:text-sm text-secondary font-medium">(Age 0–2)</span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleInfantsChange(-1)}
                              disabled={infantsCount <= 0}
                              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center hover:bg-primary-container disabled:opacity-25 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95"
                              aria-label="Decrease Infants"
                            >
                              -
                            </button>
                            <span className="font-headline text-base sm:text-lg font-bold text-on-surface min-w-[28px] text-center select-none">
                              {infantsCount}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleInfantsChange(1)}
                              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center hover:bg-primary-container transition-all shadow-sm active:scale-95"
                              aria-label="Increase Infants"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Traveler Type */}
                    <div className="md:col-span-2">
                      <label className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold mb-2">
                        Traveler Dynamics
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { id: 'solo', label: 'Solo Traveler', icon: 'person' },
                          { id: 'couple', label: 'Couple', icon: 'favorite' },
                          { id: 'family', label: 'Family with Kids', icon: 'family_restroom' },
                          { id: 'friends', label: 'Friends / Group', icon: 'groups' },
                        ].map(t => {
                          const isSelected = travellerType === t.id;
                          const isDisabled = totalTravelers === 0;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              disabled={isDisabled}
                              onClick={() => handleSelectTravelerType(t.id as TravelerType)}
                              className={`p-3 rounded-2xl flex flex-col items-center text-center gap-2 border transition-all ${
                                isDisabled
                                  ? 'bg-surface-container-low/50 text-on-surface-variant/40 border-transparent cursor-not-allowed opacity-40 select-none'
                                  : isSelected
                                  ? 'bg-primary-container text-on-primary border-primary font-bold shadow-sm cursor-pointer'
                                  : 'bg-surface-container-low text-on-surface border-transparent hover:bg-surface-container font-semibold cursor-pointer'
                              }`}
                            >
                              <span className="material-symbols-outlined text-xl">{t.icon}</span>
                              <span className="font-headline text-xs">{t.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Budget INR Input */}
                    <div className="md:col-span-2 space-y-2.5">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div>
                          <span className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold">
                            TARGET BUDGET (INR)
                          </span>
                          <label className="block font-headline text-sm font-bold text-on-surface mt-0.5">
                            Total Budget for Entire Trip
                          </label>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed/60 text-on-primary-fixed text-xs font-headline font-bold">
                          <span className="material-symbols-outlined text-xs">group</span>
                          Entire group / family
                        </span>
                      </div>

                      <div className="flex items-center p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 focus-within:ring-2 focus-within:ring-primary transition-all">
                        <span className="font-headline text-xl text-primary font-bold mr-2 select-none">₹</span>
                        <input
                          type="number"
                          step="1000"
                          min="1000"
                          placeholder="Enter your total budget"
                          value={budgetInr || ''}
                          onChange={(e) => setBudgetInr(Math.max(0, Number(e.target.value)))}
                          className="w-full bg-transparent font-headline text-lg text-on-surface font-bold focus:outline-none placeholder:text-on-surface-variant/40"
                        />
                      </div>

                      <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                        Enter the combined budget for all travellers. This is the total amount for everyone travelling together, not the budget per person.
                      </p>

                      {/* Dynamic Per-Person Budget Calculation */}
                      <div className="p-3.5 rounded-2xl bg-surface-container-high/60 border border-outline-variant/15 flex items-center justify-between gap-3 text-xs font-headline">
                        <span className="text-secondary font-semibold flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-sm text-primary">person</span>
                          Approx. budget per person:
                        </span>
                        {totalTravelers > 0 ? (
                          <span className="font-bold text-primary text-sm">
                            ₹{Math.round(budgetInr / totalTravelers).toLocaleString('en-IN')}
                            <span className="font-normal text-[11px] text-on-surface-variant ml-1">
                              ({totalTravelers} {totalTravelers === 1 ? 'traveller' : 'travellers'})
                            </span>
                          </span>
                        ) : (
                          <span className="text-on-surface-variant italic font-normal">
                            Add travellers above to calculate per-person budget
                          </span>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* STEP 3: INTERESTS & PASSIONS (Matching Stitch HTML design) */}
              {currentStep === 3 && (
                <div className="bg-surface-container-lowest p-6 sm:p-9 rounded-3xl shadow-sm border border-outline-variant/20">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <h2 className="font-headline text-headline-md text-on-surface font-bold">
                        Select Your Travel Interests & Passions
                      </h2>
                      <p className="font-body-md text-sm text-on-surface-variant mt-1">
                        Select topics to help our AI personalize activities and local discovery, or skip to generate a balanced plan.
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary font-headline text-xs font-bold shrink-0">
                      <span className="material-symbols-outlined text-base">tune</span>
                      <span>{interests.length} selected (Optional)</span>
                    </div>
                  </div>

                  {/* Chips Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 mt-6">
                    {availableInterests.map(item => {
                      const isSelected = interests.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleInterest(item.id)}
                          className={`group flex items-start gap-3.5 p-4 rounded-2xl text-left transition-all duration-200 border ${
                            isSelected
                              ? 'bg-surface-container-high border-primary/30 shadow-sm'
                              : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-primary-container text-on-primary'
                                : 'bg-surface-container-highest text-on-surface-variant group-hover:text-primary'
                            }`}
                          >
                            <span className="material-symbols-outlined text-xl">{item.icon}</span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <span className="font-headline text-xs sm:text-sm text-on-surface block truncate font-bold">
                              {item.id}
                            </span>
                            <span className="font-body-sm text-xs text-on-surface-variant line-clamp-1">
                              {item.desc}
                            </span>
                          </div>

                          <span className={`material-symbols-outlined text-xl shrink-0 ${
                            isSelected ? 'text-primary' : 'text-outline-variant'
                          }`}>
                            {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: PREFERENCES & NUANCES (Matching Stitch HTML design) */}
              {currentStep === 4 && (
                <div className="bg-surface-container-lowest p-6 sm:p-9 rounded-3xl shadow-sm border border-outline-variant/20 space-y-8">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-symbols-outlined text-primary text-xl">tune</span>
                      <h3 className="font-headline text-headline-sm text-on-surface font-bold">Fine-Tune Planning Preferences</h3>
                    </div>
                    <p className="font-body-md text-sm text-on-surface-variant">
                      Configure cadence, spending tier, and custom needs for your trip generator.
                    </p>
                  </div>

                  {/* Travel Style Segments */}
                  <div>
                    <label className="block font-headline text-xs font-bold text-on-surface mb-3 uppercase tracking-wider">
                      Travel Style & Spending Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'budget', label: 'Budget-Conscious', sign: '₹', sub: 'Hostels, trains & street food' },
                        { id: 'balanced', label: 'Balanced Flow', sign: '₹₹', sub: 'Boutique stays, local cabs & bistros' },
                        { id: 'premium', label: 'Premium Explorer', sign: '₹₹₹', sub: 'Heritage villas, chauffeured & dining' }
                      ].map(st => {
                        const isStyleActive = travelStyle === st.id;
                        return (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => setTravelStyle(st.id as TravelStyle)}
                            className={`p-3.5 rounded-2xl text-left transition-all ${
                              isStyleActive
                                ? 'bg-primary text-on-primary shadow-sm font-bold'
                                : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="block font-headline text-sm font-semibold">{st.label}</span>
                              {isStyleActive && <span className="material-symbols-outlined text-sm">done</span>}
                            </div>
                            <span className="block font-headline text-headline-sm font-bold mt-1">{st.sign}</span>
                            <span className={`font-body-sm text-xs mt-1 block ${
                              isStyleActive ? 'text-primary-fixed' : 'text-on-surface-variant'
                            }`}>
                              {st.sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Nuance Checkboxes */}
                  <div>
                    <label className="block font-headline text-xs font-bold text-on-surface mb-3 uppercase tracking-wider">
                      Trip Nuances & Custom Filters
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors">
                        <input
                          type="checkbox"
                          checked={prioritizePeaceful}
                          onChange={(e) => setPrioritizePeaceful(e.target.checked)}
                          className="mt-1 w-4 h-4 rounded text-primary accent-primary"
                        />
                        <div>
                          <span className="block font-headline text-xs sm:text-sm text-on-surface font-semibold">Prioritize peaceful & less-crowded spots</span>
                          <span className="block font-body-sm text-xs text-on-surface-variant">Avoid mass-tourist queues when possible</span>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors">
                        <input
                          type="checkbox"
                          checked={includeLocalFood}
                          onChange={(e) => setIncludeLocalFood(e.target.checked)}
                          className="mt-1 w-4 h-4 rounded text-primary accent-primary"
                        />
                        <div>
                          <span className="block font-headline text-xs sm:text-sm text-on-surface font-semibold">Include authentic local food joints</span>
                          <span className="block font-body-sm text-xs text-on-surface-variant">Recommended by neighborhood locals</span>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors">
                        <input
                          type="checkbox"
                          checked={addHiking}
                          onChange={(e) => setAddHiking(e.target.checked)}
                          className="mt-1 w-4 h-4 rounded text-primary accent-primary"
                        />
                        <div>
                          <span className="block font-headline text-xs sm:text-sm text-on-surface font-semibold">Add adventurous hiking trails</span>
                          <span className="block font-body-sm text-xs text-on-surface-variant">Include moderate 2-4 hr nature ascents</span>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors">
                        <input
                          type="checkbox"
                          checked={supportHomestays}
                          onChange={(e) => setSupportHomestays(e.target.checked)}
                          className="mt-1 w-4 h-4 rounded text-primary accent-primary"
                        />
                        <div>
                          <span className="block font-headline text-xs sm:text-sm text-on-surface font-semibold">Support community homestays & guides</span>
                          <span className="block font-body-sm text-xs text-on-surface-variant">Direct local economic benefit</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Freeform Wishes Textarea */}
                  <div>
                    <label className="block font-headline text-xs uppercase tracking-wider text-secondary font-bold mb-2" htmlFor="custom-wishes">
                      Any specific wishes or notes for Gemini AI?
                    </label>
                    <textarea
                      id="custom-wishes"
                      value={customWishes}
                      onChange={(e) => setCustomWishes(e.target.value)}
                      rows={3}
                      placeholder="e.g. Vegetarian food recommendations, sunset kayaking, photography spots with few tourists, scooter rental suggestions..."
                      className="w-full bg-surface-container-low text-on-surface font-body-md text-sm rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/60 border border-outline-variant/20"
                    ></textarea>
                  </div>
                </div>
              )}

              {/* STEP 5: REVIEW & GENERATE */}
              {currentStep === 5 && (
                <div className="bg-surface-container-lowest p-6 sm:p-9 rounded-3xl shadow-sm border border-outline-variant/20 space-y-6">
                  <div>
                    <h2 className="font-headline text-headline-md text-on-surface font-bold">
                      Review Your Trip Parameters
                    </h2>
                    <p className="font-body-md text-sm text-on-surface-variant mt-1">
                      Verify your inputs before our AI engine designs your day-by-day plan and budget breakdown.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                      <span className="font-headline text-xs text-secondary font-bold uppercase">Destination</span>
                      <p className="font-headline text-base text-on-surface font-bold">{destination}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-headline text-xs text-secondary font-bold uppercase">Target Budget</span>
                        <span className="text-[10px] font-headline font-bold text-primary bg-primary-fixed/50 px-2 py-0.5 rounded-full">
                          Entire Group
                        </span>
                      </div>
                      <p className="font-headline text-base text-primary font-bold">₹{budgetInr.toLocaleString('en-IN')}</p>
                      {totalTravelers > 0 && (
                        <p className="font-headline text-xs text-secondary">
                          ~₹{Math.round(budgetInr / totalTravelers).toLocaleString('en-IN')} per traveller
                        </p>
                      )}
                    </div>
                    <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                      <span className="font-headline text-xs text-secondary font-bold uppercase">Duration & Companions</span>
                      <p className="font-headline text-base text-on-surface font-bold">{durationDaysNightsLabel} • {totalTravelers} {totalTravelers === 1 ? 'Traveler' : 'Travelers'}</p>
                      <p className="font-headline text-xs text-secondary font-semibold">
                        {adultsCount} Adults (13–99), {childrenCount} Children (3–12), {infantsCount} Infants (0–2) {travellerType ? `(${travellerType === 'solo' ? 'Solo Traveler' : travellerType === 'couple' ? 'Couple' : travellerType === 'family' ? 'Family with Kids' : 'Friends / Group'})` : ''}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                      <span className="font-headline text-xs text-secondary font-bold uppercase">Travel Style</span>
                      <p className="font-headline text-base text-on-surface font-bold capitalize">{travelStyle} spending tier</p>
                    </div>
                  </div>

                  <div>
                    <span className="font-headline text-xs text-secondary font-bold uppercase block mb-2">Selected Interests ({interests.length})</span>
                    {interests.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {interests.map(i => (
                          <span key={i} className="px-3 py-1 rounded-full bg-surface-container text-xs font-headline font-semibold text-on-surface">
                            {i}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="font-body-sm text-xs text-on-surface-variant italic">
                        No specific interests selected. AI will generate a well-balanced itinerary covering top regional sights and authentic highlights.
                      </p>
                    )}
                  </div>

                  {customWishes && (
                    <div className="p-4 rounded-2xl bg-surface-container-low">
                      <span className="font-headline text-xs text-secondary font-bold uppercase block mb-1">Custom Notes</span>
                      <p className="font-body-sm text-xs text-on-surface italic">{customWishes}</p>
                    </div>
                  )}


                </div>
              )}

              {/* Wizard Navigation Action Buttons */}
              <div className="flex flex-col gap-4 pt-2">
                <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-full font-headline text-sm font-semibold text-on-surface bg-surface-container hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">arrow_back</span>
                      <span>Previous Step</span>
                    </button>
                  ) : <div></div>}

                  {currentStep < 5 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full font-headline text-sm font-bold text-on-primary bg-primary-container hover:bg-primary shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5"
                    >
                      <span>Continue</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleGenerateItinerary}
                      disabled={isGenerating}
                      className="w-full sm:w-auto px-8 py-4 rounded-full font-headline text-base font-bold text-on-primary bg-primary hover:bg-primary-container shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5"
                    >
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                      <span>Generate My Personalized Itinerary</span>
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Right: Sticky Live Overview Card (4 Cols) */}
            <aside className="lg:col-span-4 sticky top-24 space-y-6">
              <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-7 shadow-sm border border-outline-variant/20">
                
                {/* Header with live ping */}
                <div className="flex items-center justify-between pb-5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface font-bold">Trip Overview</h3>
                  </div>
                  <span className="font-headline text-xs text-on-surface-variant font-semibold">Draft #Live</span>
                </div>

                {/* Destination Thumbnail */}
                <div className="relative w-full h-36 rounded-2xl overflow-hidden mb-6 bg-surface-container">
                  <img
                    src={activeDestObj.hero_image}
                    alt={destination}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-transparent to-transparent flex items-end p-4">
                    <div>
                      <span className="text-xs uppercase font-headline text-primary-fixed tracking-wider font-bold">
                        Target Destination
                      </span>
                      <p className="font-headline text-headline-sm text-on-primary leading-tight font-bold">
                        {destination || 'Your Destination'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Key Trip Metadata */}
                <div className="space-y-3 font-headline text-xs">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                    <div className="flex items-center gap-2.5 text-on-surface-variant">
                      <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
                      <span>Duration</span>
                    </div>
                    <span className="text-on-surface font-bold">{durationDaysNightsLabel}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                    <div className="flex items-center gap-2.5 text-on-surface-variant">
                      <span className="material-symbols-outlined text-primary text-lg">group</span>
                      <span>Travelers</span>
                    </div>
                    <div className="text-right">
                      <span className="text-on-surface font-bold block">{totalTravelers} {totalTravelers === 1 ? 'Traveler' : 'Travelers'}</span>
                      <span className="text-secondary text-[11px] font-semibold block">
                        {adultsCount} Adults{childrenCount > 0 ? ` • ${childrenCount} Kids` : ''}{infantsCount > 0 ? ` • ${infantsCount} Inf` : ''}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                    <div className="flex items-center gap-2.5 text-on-surface-variant">
                      <span className="material-symbols-outlined text-primary text-lg">currency_rupee</span>
                      <span>Target Budget</span>
                    </div>
                    <span className="text-primary font-bold text-sm">₹{budgetInr.toLocaleString('en-IN')} Total</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                    <div className="flex items-center gap-2.5 text-on-surface-variant">
                      <span className="material-symbols-outlined text-primary text-lg">speed</span>
                      <span>Pace & Style</span>
                    </div>
                    <span className="text-on-surface font-bold capitalize">{travelStyle}</span>
                  </div>
                </div>

              </div>
            </aside>

          </div>

        </div>
      </div>

      {/* Atmospheric Generation Loading Modal */}
      {isGenerating && (
        <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/60 backdrop-blur-md p-6">
          <div className="bg-surface-container-lowest max-w-lg w-full rounded-3xl p-8 sm:p-10 shadow-2xl text-center space-y-6 border border-outline-variant/30">
            <div className="relative w-20 h-20 mx-auto">
              <div className="w-20 h-20 rounded-full border-4 border-surface-container-high border-t-primary animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">travel_explore</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-headline text-headline-sm text-on-surface font-bold">
                Synthesizing Your Itinerary
              </h3>
              <p className="font-body-md text-sm text-primary font-semibold min-h-[44px]">
                {generationStages[generationStage] || generationStages[0]}
              </p>
            </div>

            <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-700 ease-out"
                style={{ width: `${((generationStage + 1) / generationStages.length) * 100}%` }}
              ></div>
            </div>

            <p className="font-body-sm text-xs text-on-surface-variant">
              Powered by Google Gemini AI & verifiable Indian tourism benchmarks.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
