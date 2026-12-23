import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, FileText, ShieldCheck } from 'lucide-react';
import { fetchCertificates, useAsyncData } from '@/lib/data';
import { CtaSection, ErrorState, PageHero, SectionHeading, Spinner } from '@/components/ui';

const trustTiles = [
  {
    icon: ShieldCheck,
    title: 'Verified Compliance',
    text: 'Every licence and registration is kept current, with renewals tracked by our compliance desk.',
  },
  {
    icon: BadgeCheck,
    title: 'Independently Audited',
    text: 'Our quality management system is audited by accredited third-party certification bodies.',
  },
  {
    icon: FileText,
    title: 'Document-Backed Trade',
    text: 'Buyers receive genuine certificates and lot-specific analysis with every consignment.',
  },
];

export default function CertificatesPage() {
  const certificates = useAsyncData(fetchCertificates, []);

  return (
    <>
      <PageHero
        title="Certifications & Compliance"
        subtitle="The licences, registrations and audits that make every RUDRA EXIM consignment a documented, bankable transaction."
        image="https://images.pexels.com/photos/32370257/pexels-photo-32370257.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Certificates' }]}
      />

      {/* Trust tiles */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {trustTiles.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="animate-fade-up rounded-xl border border-pine-100 bg-white p-6 text-center shadow-card"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="inline-flex rounded-full bg-pine-50 p-3.5 text-pine-700">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-pine-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate grid */}
      <section className="bg-pine-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Credentials"
            title="Certified & Registered"
            description="Hover a card for the summary; scroll down for full details of what each certification covers."
          />
          {certificates.loading ? (
            <Spinner label="Loading certificates…" />
          ) : certificates.error ? (
            <div className="mt-10 flex justify-center">
              <ErrorState message={certificates.error} onRetry={certificates.reload} />
            </div>
          ) : (
            <>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {(certificates.data ?? []).map((cert, i) => (
                  <div
                    key={cert.id}
                    className="animate-fade-up rounded-2xl border border-pine-100 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex rounded-lg bg-brand-50 p-3 text-brand-600">
                        <BadgeCheck className="h-6 w-6" />
                      </span>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {cert.status_tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-pine-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-pine-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-pine-950">{cert.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-pine-600">
                      {cert.short_description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Detailed cards */}
              <div className="mt-16 space-y-6">
                {(certificates.data ?? []).map((cert) => (
                  <div
                    key={`detail-${cert.id}`}
                    className="rounded-2xl border border-pine-100 bg-white p-6 shadow-card sm:p-8"
                  >
                    <div className="grid gap-6 lg:grid-cols-3">
                      <div className="lg:col-span-2">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-display text-xl font-extrabold text-pine-950">
                            {cert.name}
                          </h3>
                          {cert.status_tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-pine-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-pine-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-pine-700">
                          {cert.detailed_description}
                        </p>
                      </div>
                      <div className="rounded-xl bg-pine-50 p-5">
                        <h4 className="font-display text-sm font-bold uppercase tracking-wider text-pine-950">
                          What This Covers
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {cert.checklist_items.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-pine-700">
                              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                              {item}
                            </li>
                          ))}
                        </ul>
                        {cert.pdf_url && (
                          <a
                            href={cert.pdf_url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
                          >
                            <FileText className="h-4 w-4" />
                            Download PDF
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-pine-600">
            Want copies of our certificates for your vendor onboarding file?{' '}
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
            >
              Request them here
              <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      <CtaSection
        title="Trade With a Fully Documented Partner"
        description="Certificates, test reports and export papers — ready for your compliance team before you even ask."
      />
    </>
  );
}
