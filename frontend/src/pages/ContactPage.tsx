import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { publicApi } from '../services/api';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const { settings, products } = useApp();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productName, setProductName] = useState('');
  const [message, setMessage] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] = useState<'WHATSAPP' | 'PHONE' | 'EMAIL'>('WHATSAPP');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!customerName.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, phone number, and enquiry details.');
      return;
    }

    setSubmitting(true);
    try {
      await publicApi.submitEnquiry({
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        productName: productName || undefined,
        message: message.trim(),
        preferredContactMethod,
      });
      setSubmitted(true);
      setCustomerName('');
      setPhone('');
      setEmail('');
      setProductName('');
      setMessage('');
    } catch {
      setErrorMsg(
        'Could not reach the backend server right now. You can send your enquiry directly via WhatsApp using the button below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello Maa Paint House, my name is ${customerName || 'a customer'}. ${
      productName ? `I am enquiring about ${productName}. ` : ''
    }${message || 'Please share product availability and pricing.'}`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-sand-dark">
          Contact & Store Visit
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold text-forest sm:text-4xl">
          Contact Maa Paint House
        </h1>
        <p className="mt-2 text-sm text-charcoal-muted sm:text-base">
          Reach out for shade cards, stock confirmation, contractor quotes, or directions to our
          Bichhua shop.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Store Details & Map */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-forest/10 bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-bold text-forest">Store Information</h2>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-muted">Shop Owner & Address</p>
                  <p className="font-bold text-forest">
                    Prop. {settings.ownerName || 'Yogesh Pawar'}
                  </p>
                  <p className="font-medium text-charcoal">{settings.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-muted">Phone Number</p>
                  <p className="font-medium text-charcoal">{settings.phoneNumber}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-muted">
                    WhatsApp Number
                  </p>
                  <p className="font-medium text-charcoal">
                    {settings.whatsappNumber || 'Configure in Admin Business Settings'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-muted">
                    Opening Hours
                  </p>
                  <p className="font-medium text-charcoal">{settings.openingHours}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-dark"
              >
                <MessageCircle className="h-4 w-4 text-sand" />
                WhatsApp Us
              </a>
              <a
                href={settings.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-xs font-semibold text-forest transition hover:bg-forest/5"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-card">
            <iframe
              title="Maa Paint House Location Map"
              src={settings.googleMapsEmbedUrl}
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="rounded-3xl border border-forest/10 bg-white p-6 shadow-card sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-forest">Send a Product Enquiry</h2>
          <p className="mt-1 text-sm text-charcoal-muted">
            Submit your requirement and our store team will follow up with availability and rates.
          </p>

          {submitted && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold">Enquiry submitted successfully!</p>
                <p className="text-xs text-emerald-800">
                  We have recorded your message for Maa Paint House. For faster response, you can
                  also ping us on WhatsApp.
                </p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-charcoal">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-4 py-2.5 text-sm text-charcoal"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-charcoal">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-4 py-2.5 text-sm text-charcoal"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-charcoal">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-4 py-2.5 text-sm text-charcoal"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-charcoal">
                  Product of Interest (Optional)
                </label>
                <select
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-4 py-2.5 text-sm text-charcoal"
                >
                  <option value="">General Enquiry / Multiple Products</option>
                  {products.map((p) => (
                    <option key={p.id} value={`${p.brandName} — ${p.name}`}>
                      {p.brandName} — {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-charcoal">
                Preferred Contact Method
              </label>
              <div className="flex flex-wrap gap-3">
                {(['WHATSAPP', 'PHONE', 'EMAIL'] as const).map((method) => (
                  <label
                    key={method}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-forest/15 bg-cream px-3.5 py-2 text-xs font-semibold"
                  >
                    <input
                      type="radio"
                      name="preferredMethod"
                      checked={preferredContactMethod === method}
                      onChange={() => setPreferredContactMethod(method)}
                      className="accent-forest"
                    />
                    {method}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-charcoal">
                Your Message / Requirement *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share room count, approximate wall area, paint brands/shades, or pack sizes you need..."
                className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-4 py-2.5 text-sm text-charcoal"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-sand" />
                {submitting ? 'Sending...' : 'Submit Enquiry'}
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-forest/20 bg-cream px-5 py-3 text-sm font-semibold text-forest transition hover:bg-forest/5"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp Instead
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
