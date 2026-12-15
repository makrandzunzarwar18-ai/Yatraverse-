import React, { useState } from 'react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-12 py-16 w-full">
      <div className="text-center space-y-3 mb-10">
        <span className="font-headline text-xs text-primary font-bold uppercase tracking-wider block">
          We'd Love to Hear From You
        </span>
        <h1 className="font-display-hero text-headline-xl text-on-surface font-bold tracking-tight">
          Contact & Community Support
        </h1>
        <p className="font-body-md text-sm text-on-surface-variant max-w-lg mx-auto leading-relaxed">
          Have suggestions for new hidden gems, local guide partnerships, or questions regarding our algorithmic planner? Drop us a line.
        </p>
      </div>

      {submitted ? (
        <div className="p-10 rounded-3xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-2xl">mark_email_read</span>
          </div>
          <h3 className="font-headline text-headline-sm text-on-surface font-bold">Message Sent</h3>
          <p className="font-body-md text-sm text-on-surface-variant max-w-md mx-auto">
            Thank you for reaching out, {formData.name}! Our team will get back to you shortly.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: '', email: '', subject: '', message: '' });
            }}
            className="px-6 py-2 rounded-full bg-primary text-on-primary font-headline text-xs font-bold"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Rohan Sharma"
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
                placeholder="rohan@example.com"
                className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
              Subject *
            </label>
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="e.g. Partnership inquiry, Destination addition..."
              className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
            />
          </div>

          <div>
            <label className="block font-headline text-xs text-secondary font-bold mb-1.5">
              Message *
            </label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Type your message here..."
              className="w-full p-3.5 rounded-2xl bg-surface-container-low font-headline text-sm text-on-surface border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-full bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-headline text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
};
