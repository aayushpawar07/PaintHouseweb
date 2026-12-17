import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Clock,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo } from './Logo';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const Layout: React.FC = () => {
  const { language, setLanguage, t, settings, categories, brands } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappGeneral = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Namaste Yogesh ji (Maa Paint House, Bichhua), mujhe paint aur rate ki jankari chahiye.'
  );

  const cleanTel = (settings?.phoneNumber || '+917723935247').replace(/[^+\d]/g, '');

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/products', label: t.nav.products },
    { to: '/brands', label: t.nav.brands },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-cream text-charcoal">
      {/* Top Information Bar */}
      <div className="bg-forest-dark text-xs text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="h-3.5 w-3.5 text-sand" />
              {settings.locationShort}
            </span>
            <span className="hidden items-center gap-1.5 text-sand-light md:inline-flex">
              <UserCheck className="h-3.5 w-3.5 text-sand" />
              {settings.ownerName ? `Prop. ${settings.ownerName}` : t.topbar.owner}
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <Clock className="h-3.5 w-3.5 text-sand" />
              {t.topbar.hoursLabel} {settings.openingHours}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={`tel:${cleanTel}`}
              className="inline-flex items-center gap-1 font-semibold text-white transition hover:text-sand"
            >
              <Phone className="h-3.5 w-3.5 text-sand" />
              <span>{settings.phoneNumber}</span>
            </a>

            <span className="text-white/25">|</span>

            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="focus-ring inline-flex items-center gap-1 rounded-md bg-sand px-2.5 py-0.5 text-[11px] font-bold text-charcoal transition hover:bg-sand-light"
              aria-label="Switch language between English and Hindi"
            >
              <Globe className="h-3 w-3" />
              {language === 'en' ? 'हिंदी में देखें' : 'English'}
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-forest/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="focus-ring rounded-xl">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `focus-ring rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-forest text-white'
                      : 'text-charcoal hover:bg-forest-muted hover:text-forest'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              to="/admin"
              className="focus-ring inline-flex items-center gap-1.5 rounded-xl border border-forest/20 px-3 py-2 text-xs font-semibold text-forest transition hover:bg-forest-muted"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.nav.admin}
            </Link>
            <a
              href={whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              {t.topbar.whatsappUs}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="rounded-lg bg-forest-muted px-2.5 py-1.5 text-xs font-bold text-forest"
            >
              {language === 'en' ? 'हिंदी' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="focus-ring inline-flex items-center justify-center rounded-xl border border-forest/15 p-2 text-forest"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-forest/10 bg-white px-4 pb-5 pt-3 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-forest text-white' : 'text-charcoal hover:bg-cream'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-forest/10 pt-3">
                <a
                  href={`tel:${cleanTel}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sand px-3 py-2.5 text-xs font-bold text-charcoal"
                >
                  <Phone className="h-4 w-4" />
                  Call Shop
                </a>
                <a
                  href={whatsappGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.topbar.whatsappUs}
                </a>
              </div>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-forest/20 px-3 py-2 text-xs font-semibold text-forest"
              >
                <ShieldCheck className="h-4 w-4" />
                {t.nav.admin}
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 pb-16 sm:pb-0">
        <Outlet />
      </main>

      {/* Mobile Sticky Bottom Bar (Easy Call & WhatsApp for Village Users) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-2 border-t border-forest/15 bg-white p-2 shadow-elevated sm:hidden">
        <a
          href={`tel:${cleanTel}`}
          className="flex items-center justify-center gap-2 rounded-xl bg-sand py-2.5 text-xs font-bold text-charcoal"
        >
          <Phone className="h-4 w-4" />
          Call: 7723935247
        </a>
        <a
          href={whatsappGeneral}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Enquiry
        </a>
      </div>

      {/* Desktop Floating WhatsApp Quick Enquiry Button */}
      <a
        href={whatsappGeneral}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="focus-ring fixed bottom-6 right-6 z-30 hidden items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-elevated ring-2 ring-white transition hover:scale-105 hover:bg-emerald-700 sm:inline-flex"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp: +91 7723935247</span>
      </a>

      {/* Footer */}
      <footer className="bg-forest-dark text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <Logo variant="light" />
            <p className="mt-4 text-sm leading-relaxed text-white/85">
              Trusted paint and painting accessories shop in Bichhua, Chhindwara. Serving
              homeowners, village builders, painters, and contractors.
            </p>
            <p className="mt-3 text-xs font-semibold text-sand">
              Owner: {settings.ownerName || 'Yogesh Pawar'}
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-sand">Categories</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link to={`/category/${cat.slug}`} className="transition hover:text-sand">
                    {language === 'hi' ? cat.nameHi : cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-sand">Paint Brands</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {brands.slice(0, 7).map((brand) => (
                <li key={brand.id}>
                  <Link to={`/brands/${brand.slug}`} className="transition hover:text-sand">
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-sand">Shop Address & Contact</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-white/85">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sand" />
                <a href={`tel:${cleanTel}`} className="font-semibold hover:text-sand">
                  {settings.phoneNumber}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-sand" />
                <span>{settings.openingHours}</span>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
              >
                WhatsApp Us
              </a>
              <a
                href={settings.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-sand px-3.5 py-2 text-xs font-bold text-charcoal transition hover:bg-sand-light"
              >
                {t.common.getDirections}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/75 sm:flex-row sm:px-6 lg:px-8">
            <p>
              © {new Date().getFullYear()} {settings.shopName} (Prop. {settings.ownerName || 'Yogesh Pawar'}),
              Near Mata Mandir, Bichhua, Chhindwara.
            </p>
            <div className="flex gap-4">
              <Link to="/products" className="hover:text-sand">
                {t.nav.products}
              </Link>
              <Link to="/contact" className="hover:text-sand">
                {t.nav.contact}
              </Link>
              <Link to="/admin" className="hover:text-sand">
                {t.nav.admin}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
