import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { categories, settings } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-widest text-sand-dark">
            About Maa Paint House
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-forest sm:text-5xl">
            Colours That Make a Home.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
            Maa Paint House (Proprietor: <strong className="text-charcoal">{settings.ownerName || 'Yogesh Pawar'}</strong>) is a retail paint and painting accessories shop{' '}
            <strong className="text-charcoal">near Mata Mandir, Bichhua, Chhindwara, Madhya Pradesh</strong>. We serve
            local homeowners, village builders, painters, and contractors with wall paints,
            waterproofing solutions, wood finishes, surface preparation materials, and painting tools.
          </p>
          <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
            As an independent local paint retailer, our focus is helping every customer choose the
            right product system—from wall putty and primer to interior and exterior topcoats—suited
            to local weather conditions and project budgets.
          </p>

          <div className="mt-6 space-y-3">
            {[
              'Clear guidance on interior vs. exterior wall preparation and primers',
              'Support for individual rooms as well as full building projects',
              'Complete catalogue of paints, putty, primers, waterproofing, and painting tools',
              'Direct WhatsApp, phone, and in-store enquiries in Bichhua',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-sm text-charcoal">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark"
            >
              Browse Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-forest/20 bg-white px-5 py-3 text-sm font-semibold text-forest transition hover:bg-cream"
            >
              Visit Store
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          <img
            src="/images/hero-living-room.jpg"
            alt="Painted living room inspiration"
            className="h-56 w-full rounded-2xl object-cover shadow-card sm:col-span-2 sm:h-64"
          />
          <img
            src="/images/exterior-home.jpg"
            alt="Weatherproof home exterior finish"
            className="h-44 w-full rounded-2xl object-cover shadow-card"
          />
          <img
            src="/images/painting-tools.jpg"
            alt="Painting brushes, rollers, and accessories"
            className="h-44 w-full rounded-2xl object-cover shadow-card"
          />
        </div>
      </div>

      {/* Store Commitments */}
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
          <Users className="h-7 w-7 text-forest" />
          <h2 className="mt-3 font-display text-xl font-bold text-forest">
            Homeowners & Contractors
          </h2>
          <p className="mt-2 text-sm text-charcoal-muted">
            Whether you are repainting a single room or managing a residential construction site in
            Bichhua and surrounding Chhindwara areas, we assist with material planning.
          </p>
        </div>

        <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
          <ShieldCheck className="h-7 w-7 text-forest" />
          <h2 className="mt-3 font-display text-xl font-bold text-forest">
            Transparent Enquiries
          </h2>
          <p className="mt-2 text-sm text-charcoal-muted">
            We encourage checking live stock, tinting shades, and current retail pricing directly by
            phone, WhatsApp, or store visit so you receive accurate information.
          </p>
        </div>

        <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
          <MapPin className="h-7 w-7 text-forest" />
          <h2 className="mt-3 font-display text-xl font-bold text-forest">Local Store Presence</h2>
          <p className="mt-2 text-sm text-charcoal-muted">{settings.address}</p>
        </div>
      </div>

      {/* Product Categories Summary */}
      <div className="mt-16 rounded-3xl border border-forest/10 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-display text-2xl font-bold text-forest">
          Product Categories Available for Enquiry
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="rounded-xl border border-forest/10 bg-cream px-4 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
