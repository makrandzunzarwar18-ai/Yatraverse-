import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { itineraryService } from '../services/itineraryService';
import { Itinerary } from '../types/itinerary';

export const SavedTripsPage: React.FC = () => {
  const [trips, setTrips] = useState<Itinerary[]>(itineraryService.getSavedTrips());

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this saved itinerary from your device?')) {
      itineraryService.removeSavedTrip(id);
      setTrips(itineraryService.getSavedTrips());
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-outline-variant/20 gap-4">
        <div>
          <span className="font-headline text-xs text-primary font-bold uppercase tracking-wider block">
            Personal Journey Hub
          </span>
          <h1 className="font-display-hero text-headline-lg lg:text-headline-xl text-on-surface font-bold tracking-tight mt-1">
            Saved Trips & Itineraries
          </h1>
          <p className="font-body-md text-sm text-on-surface-variant mt-1">
            Access your curated draft plans, itemized INR budgets, and day schedules anytime.
          </p>
        </div>

        <Link
          to="/plan-a-trip"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary hover:bg-primary font-headline text-sm font-bold shadow-sm transition-all self-start md:self-auto"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Plan a New Trip</span>
        </Link>
      </div>

      {trips.length === 0 ? (
        <div className="text-center py-24 space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto text-primary">
            <span className="material-symbols-outlined text-3xl">map</span>
          </div>
          <h3 className="font-headline text-headline-sm text-on-surface font-bold">No saved journeys yet</h3>
          <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
            Use our AI Trip Architect to generate your custom travel itinerary and bookmark your favorite drafts here.
          </p>
          <Link
            to="/plan-a-trip"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-on-primary font-headline text-sm font-bold shadow-md hover:bg-primary-container transition-all"
          >
            <span>Plan Your First Adventure</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {trips.map(trip => (
            <div
              key={trip.id}
              className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow border border-outline-variant/20 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-headline text-xs font-bold">
                    {trip.destination}
                  </span>
                  <span className="font-headline text-xs text-on-surface-variant">
                    {trip.duration_days} Days
                  </span>
                </div>

                <h3 className="font-headline text-lg font-bold text-on-surface line-clamp-1">
                  {trip.title}
                </h3>

                <p className="font-body-sm text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                  {trip.trip_summary}
                </p>

                <div className="p-3 rounded-2xl bg-surface-container-low flex justify-between items-center text-xs font-headline">
                  <span className="text-on-surface-variant">Target Budget:</span>
                  <span className="text-primary font-bold">₹{trip.budget.total_estimated_inr.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-surface-container flex items-center justify-between gap-2">
                <Link
                  to={`/itinerary/${trip.id}`}
                  className="px-4 py-2 rounded-full bg-primary-container text-on-primary font-headline text-xs font-bold hover:bg-primary transition-all flex items-center gap-1"
                >
                  <span>Open Plan</span>
                  <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </Link>

                <button
                  type="button"
                  onClick={() => handleDelete(trip.id)}
                  className="p-2 text-on-surface-variant hover:text-error transition-colors rounded-xl hover:bg-error-container/20"
                  title="Remove from saved"
                >
                  <span className="material-symbols-outlined text-lg">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
