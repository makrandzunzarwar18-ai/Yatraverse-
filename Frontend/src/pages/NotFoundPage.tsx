import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20 space-y-5">
      <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center text-primary mx-auto">
        <span className="material-symbols-outlined text-4xl">travel_explore</span>
      </div>
      <h1 className="font-display-hero text-headline-xl text-on-surface font-bold">
        Off the Mapped Trail (404)
      </h1>
      <p className="font-body-md text-base text-on-surface-variant max-w-md mx-auto">
        The destination or page you are looking for has taken a detour or does not exist.
      </p>
      <div className="flex items-center gap-3 pt-2">
        <Link
          to="/"
          className="px-6 py-3 rounded-full bg-primary text-on-primary font-headline text-xs font-bold shadow-sm hover:bg-primary-container transition-all"
        >
          Return Home
        </Link>
        <Link
          to="/explore"
          className="px-6 py-3 rounded-full bg-surface-container text-on-surface font-headline text-xs font-bold hover:bg-surface-variant transition-colors"
        >
          Explore Destinations
        </Link>
      </div>
    </div>
  );
};
