import { PageHero } from '@/components/ui';

const sections = [
  {
    title: '1. Quotations & Orders',
    body: [
      'All quotations issued by RUDRA EXIM are valid for the period stated on the quotation, typically 15 days unless otherwise noted. An order is formed only upon our written order confirmation. Prices are quoted in the currency stated and are subject to the Incoterms rule agreed in writing.',
    ],
  },
  {
    title: '2. Product Specifications & Quality',
    body: [
      'Products are supplied against the written specification agreed at order confirmation. Pre-shipment samples are available on request. Quality claims, where warranted, must be lodged in writing within 14 days of container discharge with supporting evidence (photos, independent survey report or lab results).',
    ],
  },
  {
    title: '3. Payment Terms',
    body: [
      'Payment terms are stated on each order confirmation. Accepted instruments include telegraphic transfer (advance or against documents) and irrevocable letter of credit for qualifying volumes. Title in the goods passes upon receipt of full payment, unless otherwise agreed in writing.',
    ],
  },
  {
    title: '4. Shipping & Delivery',
    body: [
      'Delivery windows are estimates given in good faith based on production and vessel schedules. We are not liable for delays caused by shipping lines, port congestion, weather, or events beyond our reasonable control. Risk in the goods passes according to the agreed Incoterms rule.',
    ],
  },
  {
    title: '5. Documentation',
    body: [
      'Standard export documentation (commercial invoice, packing list, bill of lading, Certificate of Origin) is provided with every shipment. Phytosanitary, health or other certificates are provided where required by the destination country and agreed at order stage.',
    ],
  },
  {
    title: '6. Liability',
    body: [
      'Our liability for any claim relating to goods supplied is limited to the invoice value of the goods concerned. We are not liable for indirect or consequential losses, including loss of production or profit, to the maximum extent permitted by applicable law.',
    ],
  },
  {
    title: '7. Governing Law',
    body: [
      'These terms are governed by the laws of India. Disputes shall be referred to arbitration or the courts of Gujarat, India, unless a different forum is agreed in writing between the parties.',
    ],
  },
  {
    title: '8. Contact',
    body: [
      'Questions about these terms can be directed to bhavyabharatgala@gmail.com or +91 70163 56381.',
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        subtitle="The commercial terms that govern quotations, orders and shipments from RUDRA EXIM."
        image="https://images.pexels.com/photos/29002683/pexels-photo-29002683.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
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
            Last updated: December 2026. These terms apply unless superseded by a signed supply
            agreement between the parties.
          </p>
        </div>
      </section>
    </>
  );
}
