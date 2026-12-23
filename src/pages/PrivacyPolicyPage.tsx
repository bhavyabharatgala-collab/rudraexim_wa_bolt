import { PageHero } from '@/components/ui';

const sections = [
  {
    title: '1. Information We Collect',
    body: [
      'When you submit an enquiry through this website, we collect the details you provide: your name, email address, phone number and the content of your message. This information is used solely to respond to your enquiry and, where relevant, to prepare quotations.',
      'We do not collect payment information, and we do not sell, rent or trade your personal information to third parties.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    body: [
      'Contact details are used to reply to your enquiry, provide quotations, and — only if you ask us to — keep you updated on products and pricing. Enquiry records may be retained for our internal quality and compliance records.',
    ],
  },
  {
    title: '3. Data Sharing',
    body: [
      'Your enquiry is stored on secure infrastructure operated by our website platform provider and is accessible only to RUDRA EXIM staff involved in handling your request. We share information with logistics or certification partners only when required to service your order, and only the minimum necessary.',
    ],
  },
  {
    title: '4. Data Retention & Your Rights',
    body: [
      'We retain enquiry records for as long as needed to service the request and meet record-keeping obligations. You may request access to, correction of, or deletion of your personal information at any time by emailing us. We will action reasonable requests promptly.',
    ],
  },
  {
    title: '5. Cookies & Analytics',
    body: [
      'This website uses only essential technical storage needed to serve pages. We do not run advertising trackers. If we add analytics in the future, this policy will be updated first.',
    ],
  },
  {
    title: '6. Contact',
    body: [
      'For any privacy question or request, email bhavyabharatgala@gmail.com or call +91 70163 56381. We aim to respond within two business days.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="How RUDRA EXIM collects, uses and protects the information you share with us."
        image="https://images.pexels.com/photos/29002683/pexels-photo-29002683.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {sections.map((s) => (
            <div key={s.title} className="mb-10 last:mb-0">
              <h2 className="font-display text-xl font-extrabold text-pine-950">{s.title}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-pine-700">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <p className="mt-8 rounded-xl bg-pine-50 p-5 text-sm text-pine-600">
            Last updated: December 2026. This policy may be revised from time to time; the current
            version will always be published on this page.
          </p>
        </div>
      </section>
    </>
  );
}
