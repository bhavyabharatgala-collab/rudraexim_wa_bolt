import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { CtaSection, PageHero, SectionHeading } from '@/components/ui';
import EnquiryForm from '@/components/EnquiryForm';

export default function ContactPage() {
  const params = new URLSearchParams(useLocation().search);
  const product = params.get('product');

  useEffect(() => {
    document.title = 'Contact Us | RUDRA EXIM';
    return () => {
      document.title = 'RUDRA EXIM | Indian Exporter of Dehydrated Vegetables, Spices & Chemicals';
    };
  }, []);

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Tell us what you'd like to source. Our export team replies to every enquiry within one business day."
        image="https://images.pexels.com/photos/6585817/pexels-photo-6585817.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <SectionHeading
                align="left"
                eyebrow="Send an Enquiry"
                title="Request a Quote or Sample"
                description="Share your product interest, target quantity and destination port for the fastest response."
              />
              {product && (
                <p className="mt-4 rounded-lg bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">
                  Enquiring about: {product}
                </p>
              )}
              <div className="mt-8">
                <EnquiryForm sourcePage={product ? `product:${product}` : 'contact'} />
              </div>
            </div>

            {/* Info card */}
            <div className="lg:col-span-2">
              <div className="space-y-4 rounded-2xl bg-pine-950 p-6 text-pine-200 sm:p-8 lg:sticky lg:top-32">
                <h2 className="font-display text-xl font-extrabold text-white">Contact Details</h2>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                    <span>
                      {COMPANY.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                      <span className="block">{COMPANY.addressCity}</span>
                    </span>
                  </li>
                  <li>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="flex items-start gap-3 transition-colors hover:text-white"
                    >
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                      <span className="break-all">{COMPANY.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${COMPANY.phoneHref}`}
                      className="flex items-start gap-3 transition-colors hover:text-white"
                    >
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                      {COMPANY.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                    <span>
                      Monday – Saturday
                      <span className="block">9:00 AM – 7:00 PM IST</span>
                    </span>
                  </li>
                </ul>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-card transition-all hover:brightness-95"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <p className="text-xs text-pine-400">
                  Prefer messaging? WhatsApp is the quickest way to reach our export desk during
                  business hours.
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-14">
            <SectionHeading eyebrow="Find Us" title="Our Location in Gujarat, India" />
            <div className="mt-8 overflow-hidden rounded-2xl shadow-card">
              <iframe
                title="RUDRA EXIM office location"
                src="https://www.google.com/maps?q=Gujarat,%20India&output=embed"
                className="h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        title="Prefer to Talk It Through?"
        description="Call or WhatsApp us during business hours — you'll speak directly with the export team, not a call centre."
      />
    </>
  );
}
