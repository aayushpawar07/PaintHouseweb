import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Brush,
  CheckCircle2,
  DoorClosed,
  Droplets,
  ExternalLink,
  Home,
  Layers,
  MapPin,
  MessageCircle,
  PaintBucket,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Tag,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const HomePage: React.FC = () => {
  const { categories, products, brands, offers, settings, t, language } = useApp();

  const featuredPool = products.filter((p) => p.featured && p.active);
  const featuredProducts = [
    ...featuredPool.filter((p) => p.brandSlug === 'asian-paints').slice(0, 3),
    ...featuredPool.filter((p) => p.brandSlug === 'berger-paints').slice(0, 2),
    ...featuredPool.filter((p) => p.brandSlug === 'birla-opus-paints').slice(0, 3),
  ];
  if (featuredProducts.length < 8) {
    for (const item of featuredPool) {
      if (!featuredProducts.some((p) => p.id === item.id)) {
        featuredProducts.push(item);
      }
      if (featuredProducts.length >= 8) break;
    }
  }
  const dailyEssentials = products
    .filter(
      (p) =>
        p.active &&
        (p.usageArea === 'TOOLS' ||
          p.categorySlug === 'brushes-and-rollers' ||
          p.categorySlug === 'painting-tools-and-accessories' ||
          p.categorySlug === 'paint-thinners' ||
          p.categorySlug === 'wall-putty' ||
          p.categorySlug === 'primers')
    )
    .slice(0, 8);
  const activeOffers = offers.filter((o) => o.active);
  const cleanTel = (settings?.phoneNumber || '+917723935247').replace(/[^+\d]/g, '');

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Namaste Yogesh ji (Maa Paint House, Bichhua), mujhe apne ghar ke paint aur rate ki jankari chahiye.'
  );

  const roomQuickGuide = [
    {
      title: language === 'hi' ? 'घर के अंदर की दीवार' : 'Inside Rooms & Hall',
      sub: language === 'hi' ? 'कमरे, हॉल और छत के लिए पेंट' : 'अंदर की दीवार (Interior Paints)',
      to: '/category/interior-wall-paints',
      icon: Home,
      bg: 'bg-forest-muted border-forest/15',
    },
    {
      title: language === 'hi' ? 'घर के बाहर की दीवार' : 'Outside Front Walls',
      sub: language === 'hi' ? 'धूप और बारिश से सुरक्षा' : 'बाहर की दीवार (Exterior Paints)',
      to: '/category/exterior-wall-paints',
      icon: Sun,
      bg: 'bg-sand-light border-sand/40',
    },
    {
      title: language === 'hi' ? 'पुट्टी और प्राइमर' : 'Wall Putty & Primer',
      sub: language === 'hi' ? 'पेंट से पहले मजबूत बेस' : 'दीवार चिकनी और मजबूत बनाएं',
      to: '/category/wall-putty',
      icon: Layers,
      bg: 'bg-coral-light border-coral/25',
    },
    {
      title: language === 'hi' ? 'छत व दीवार की सीपेज' : 'Dampness & Seepage',
      sub: language === 'hi' ? 'नमी और पानी रिसाव रोकें' : 'सीपेज रोकें (Waterproofing)',
      to: '/category/waterproofing-products',
      icon: Droplets,
      bg: 'bg-sky-50 border-sky-200',
    },
    {
      title: language === 'hi' ? 'दरवाज़ा, खिड़की व ग्रिल' : 'Doors & Iron Grilles',
      sub: language === 'hi' ? 'लकड़ी पॉलिश व ऑयल पेंट' : 'दरवाज़ा व लोहे का पेंट (Enamel)',
      to: '/category/oil-and-enamel-paints',
      icon: DoorClosed,
      bg: 'bg-amber-50 border-amber-200',
    },
    {
      title: language === 'hi' ? 'ब्रश, रोलर व औज़ार' : 'Brushes, Rollers & Tools',
      sub: language === 'hi' ? 'रेगमाल, पत्ती, टेप व थिनर' : 'पेंटिंग के सारे औज़ार (Tools)',
      to: '/category/brushes-and-rollers',
      icon: Brush,
      bg: 'bg-emerald-50 border-emerald-200',
    },
  ];

  const easySteps = [
    {
      step: '01',
      title: language === 'hi' ? 'सही पेंट और कंपनी चुनें' : 'Pick Paint or Send Room Photo',
      desc:
        language === 'hi'
          ? 'कमरे के अंदर, बाहर, पुट्टी या सीपेज के लिए आसान लिस्ट में से उत्पाद देखें।'
          : 'Browse by room or send a photo of your wall on WhatsApp — we will suggest the right paint & primer.',
      tint: 'bg-forest-muted border-forest/15',
    },
    {
      step: '02',
      title: language === 'hi' ? 'मात्रा और शेड कार्ड समझें' : 'Ask Litres & Check Shade Cards',
      desc:
        language === 'hi'
          ? 'कमरे के हिसाब से कितने लीटर पेंट या पुट्टी लगेगी, इसकी सही जानकारी पाएं।'
          : 'Tell us your room count or wall size — we will help you estimate buckets, putty bags, and primers.',
      tint: 'bg-sand-light border-sand/40',
    },
    {
      step: '03',
      title: language === 'hi' ? 'कॉल या व्हाट्सएप से रेट पूछें' : 'Call / WhatsApp Yogesh Pawar',
      desc:
        language === 'hi'
          ? 'ताज़ा भाव और स्टॉक के लिए +91 7723935247 पर बात करें या माता मंदिर के पास बिछुआ दुकान आएं।'
          : 'Call or WhatsApp +91 7723935247 for today’s shop rates or visit Near Mata Mandir, Bichhua.',
      tint: 'bg-coral-light border-coral/25',
    },
  ];

  const whyChooseItems = [
    {
      icon: PaintBucket,
      title: language === 'hi' ? 'सभी बड़े ब्रांड एक जगह' : 'Top Brands Under One Roof',
      desc:
        language === 'hi'
          ? 'एशियन पेंट्स, बर्जर पेंट्स, बिड़ला ओपस पेंट्स, बिड़ला व्हाइट और डॉ. फिक्सिट — बिछुआ में उपलब्ध।'
          : 'Asian Paints, Berger Paints, Birla Opus Paints, Birla White, JK WallMaxX & Dr. Fixit in one shop.',
    },
    {
      icon: Palette,
      title: language === 'hi' ? 'शेड कार्ड से पक्का चुनाव' : 'Physical Shade Cards in Shop',
      desc:
        language === 'hi'
          ? 'दुकान पर असली शेड कार्ड देखकर अपने कमरे और बाहरी दीवार के लिए सही रंग चुनें।'
          : 'Verify matte, sheen, and gloss shade cards directly in person before mixing.',
    },
    {
      icon: PaintBucket,
      title: language === 'hi' ? 'सही मात्रा का मार्गदर्शन' : 'Honest Quantity Guidance',
      desc:
        language === 'hi'
          ? 'पेंटर और घर मालिकों को कम खर्च में सही पुट्टी, प्राइमर और पेंट की सलाह।'
          : 'Practical advice on putty, primer, and paint litres so you do not overbuy.',
    },
    {
      icon: ShieldCheck,
      title: language === 'hi' ? 'आसान व्हाट्सएप व कॉल मदद' : 'Direct Owner Support',
      desc:
        language === 'hi'
          ? 'प्रो. योगेश पवार (+91 7723935247) से सीधे फोन या व्हाट्सएप पर बात करें।'
          : 'Talk directly with proprietor Yogesh Pawar (+91 7723935247) near Mata Mandir, Bichhua.',
    },
  ];

  return (
    <div>
      {/* Hero Section (Asian Paints Safe Painting Service Inspired) */}
      <section className="relative overflow-hidden bg-forest-dark text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-living-room.jpg"
            alt="Modern Indian home painted with smooth wall finishes"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-dark via-forest/90 to-forest-dark/55" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-sand/50 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sand-light backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-sand" />
              {t.hero.badge}
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t.hero.heading}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {t.hero.subheading}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-sand px-6 py-3.5 text-sm font-bold text-charcoal shadow-elevated transition hover:bg-sand-light"
              >
                {t.hero.exploreBtn}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-elevated transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                {t.hero.whatsappBtn}
              </a>

              <a
                href={`tel:${cleanTel}`}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4 text-sand" />
                {settings.phoneNumber}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 shadow-elevated backdrop-blur">
              <img
                src="/images/hero-living-room.jpg"
                alt="Freshly painted living room wall showcase"
                className="h-64 w-full rounded-2xl object-cover sm:h-72"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs">
                <span className="font-semibold text-white">
                  Prop. {settings.ownerName || 'Yogesh Pawar'} • Near Mata Mandir
                </span>
                <span className="rounded-full bg-sand px-3 py-0.5 font-bold text-charcoal">
                  +91 7723935247
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Village-Friendly Quick Room Guide */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
            {t.sections.roomGuideTitle}
          </h2>
          <p className="mt-1.5 text-sm text-charcoal-muted">{t.sections.roomGuideSubtitle}</p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roomQuickGuide.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className={`group flex items-center gap-4 rounded-2xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card ${item.bg}`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-forest shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-bold text-charcoal group-hover:text-forest">
                    {item.title}
                  </h3>
                  <p className="text-xs text-charcoal-muted">{item.sub}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-forest transition group-hover:translate-x-1" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3 Easy Steps (Asian Paints Safe Painting Service Style) */}
      <section className="border-y border-forest/10 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
              {t.sections.stepsTitle}
            </h2>
            <p className="mt-1.5 text-sm text-charcoal-muted">{t.sections.stepsSubtitle}</p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {easySteps.map((s) => (
              <div key={s.step} className={`rounded-2xl border p-6 ${s.tint}`}>
                <span className="inline-block rounded-lg bg-forest px-3 py-1 text-xs font-bold text-sand">
                  STEP {s.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-charcoal">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-forest sm:text-4xl">
              {t.sections.categoriesTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-charcoal-muted sm:text-base">
              {t.sections.categoriesSubtitle}
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
          >
            {t.common.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories
            .filter((c) => c.active)
            .map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="h-32 overflow-hidden">
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-semibold text-charcoal group-hover:text-forest">
                    {language === 'hi' ? cat.nameHi : cat.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-charcoal-muted">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-y border-forest/10 bg-cream-dark/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-forest">
                Asian Paints • Berger Paints • Birla Opus Paints
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-forest sm:text-4xl">
                {t.sections.featuredTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-charcoal-muted sm:text-base">
                {t.sections.featuredSubtitle}
              </p>
            </div>
            <Link
              to="/products"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-dark"
            >
              {t.hero.exploreBtn}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Explore Paint Brands */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-forest sm:text-4xl">
              {t.sections.brandsTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-charcoal-muted sm:text-base">
              {t.sections.brandsSubtitle}
            </p>
          </div>
          <Link
            to="/brands"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
          >
            {t.common.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brands
            .filter((b) => b.active)
            .map((brand) => (
              <div
                key={brand.id}
                className="flex flex-col justify-between rounded-2xl border border-forest/10 bg-white p-5 shadow-card transition hover:border-forest/30 hover:shadow-elevated"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-forest">{brand.name}</h3>
                    {brand.authorizedDealer && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sand/30 px-2 py-0.5 text-[10px] font-semibold text-charcoal">
                        <Award className="h-3 w-3" />
                        Authorized
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-coral">{brand.tagline}</p>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-charcoal-muted">
                    {brand.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-forest/10 pt-3">
                  <Link
                    to={`/brands/${brand.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:underline"
                  >
                    Browse Range
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {brand.officialUrl && (
                    <a
                      href={brand.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal-muted hover:text-forest"
                      title={`Official website: ${brand.name}`}
                      aria-label={`Official website: ${brand.name}`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Daily Paint Shop Essentials (Tools, Putty, Primers, Thinners) */}
      <section className="border-y border-forest/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-coral">
                Everyday Shop Items • दुकान का रोज़मर्रा का सामान
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-forest sm:text-4xl">
                {language === 'hi'
                  ? 'पुट्टी, प्राइमर, ब्रश, रोलर और पेंटिंग टूल्स'
                  : 'Putty, Primers, Brushes, Rollers & Shop Essentials'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-charcoal-muted sm:text-base">
                {language === 'hi'
                  ? 'व्हाइट सीमेंट, वॉल पुट्टी, प्राइमर, तारपीन तेल, थिनर, रेगमाल, पत्ती, टेप और स्प्रे गन एक ही दुकान पर।'
                  : 'White cement, wall putty, primers, crack fillers, brushes, rollers, masking tape, sandpaper, putty blades, thinners, and spray guns.'}
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
            >
              {t.common.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dailyEssentials.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Maa Paint House */}
      <section className="bg-forest py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              {t.sections.whyChooseTitle}
            </h2>
            <p className="mt-2 text-sm text-white/80 sm:text-base">
              {t.sections.whyChooseSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-charcoal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Store Highlights & Offers */}
      {activeOffers.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-forest sm:text-4xl">
            {t.sections.offersTitle}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {activeOffers.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-col justify-between rounded-2xl border border-sand/60 bg-gradient-to-br from-sand-light via-white to-forest-muted p-6 shadow-card"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1 text-xs font-semibold text-sand">
                    <Tag className="h-3.5 w-3.5" />
                    {offer.discountText}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-forest">
                    {offer.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-muted">{offer.subtitle}</p>
                </div>
                <div className="mt-5 flex items-center justify-between text-xs text-charcoal-muted">
                  <span>Valid until {offer.expiryDate}</span>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-forest hover:underline"
                  >
                    Ask on WhatsApp
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact & Store Location */}
      <section className="border-t border-forest/10 bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold text-forest sm:text-4xl">
              {t.sections.contactTitle}
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted sm:text-base">
              {t.sections.contactSubtitle}
            </p>

            <div className="mt-6 space-y-4 rounded-2xl border border-forest/10 bg-cream p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Shop Owner & Address
                  </p>
                  <p className="text-sm font-bold text-forest">
                    Prop. {settings.ownerName || 'Yogesh Pawar'}
                  </p>
                  <p className="text-sm font-medium text-charcoal">{settings.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${cleanTel}`}
                    className="text-sm font-bold text-forest hover:underline"
                  >
                    {settings.phoneNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Opening Hours
                  </p>
                  <p className="text-sm font-medium text-charcoal">{settings.openingHours}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={settings.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sand px-4 py-2.5 text-xs font-bold text-charcoal transition hover:bg-sand-light"
                >
                  {t.common.getDirections}
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-forest/10 bg-cream shadow-card lg:col-span-7">
            <iframe
              title="Maa Paint House Near Mata Mandir Bichhua Chhindwara Map"
              src={settings.googleMapsEmbedUrl}
              className="h-80 w-full border-0 lg:h-full lg:min-h-[340px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
