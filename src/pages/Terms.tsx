import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import PageHero from '../components/PageHero';
import { formatPhoneDisplay, telHref } from '../lib/format';

export default function Terms() {
  const site = useSiteData();
  const { profile } = site;
  useSeo('terms', profile, site.areas);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        crumbs={[{ name: 'Terms & Conditions', path: '/terms-and-conditions' }]}
        intro="The terms that apply when you use the Jaiswal Tempo Service website and when you make a tempo, pickup or goods transport enquiry with us."
      />

      <section className="section bg-white">
        <div className="container-x">
          <div className="prose-jts mx-auto max-w-3xl">
            <p className="!mt-0 text-sm font-semibold uppercase tracking-wider text-muted">Last updated: 22 December 2026</p>

            <h2>1. About these terms</h2>
            <p>
              This website is owned and operated by Jaiswal Tempo Service (JTS), Ayodhya, Uttar Pradesh, India. By
              using this website or sending an enquiry through it, you agree to these terms. If you do not agree,
              please do not use the website.
            </p>

            <h2>2. Information on this website</h2>
            <p>
              The content on this website is provided for general information about our services. We try to keep it
              accurate and up to date, but details such as vehicle availability, charges, timings and service
              coverage are confirmed directly by JTS on call or WhatsApp before any booking.
            </p>

            <h2>3. Enquiries are not confirmed bookings</h2>
            <p>
              The enquiry form, WhatsApp messages and phone calls are used to share your requirement. A booking is
              confirmed only when Jaiswal Tempo Service confirms the vehicle, date and charges with you. JTS may
              decline a requirement if a suitable vehicle is not available or the trip cannot be covered.
            </p>

            <h2>4. Charges and payment</h2>
            <p>
              Charges depend on the vehicle type, distance, quantity and type of goods, and any loading or unloading
              help you need. Charges are shared with you on call or WhatsApp and confirmed before your booking. This
              website does not collect online payments; payment is made directly to JTS as agreed at the time of
              booking.
            </p>

            <h2>5. Your responsibilities</h2>
            <ul>
              <li>Give accurate details of your pickup location, destination, goods and preferred date.</li>
              <li>Only ask us to transport lawful goods, and tell us in advance about fragile, heavy or awkward items.</li>
              <li>Arrange any permissions, parking or society approvals needed at the pickup and delivery points.</li>
              <li>Be present, or arrange someone responsible, at the pickup and delivery points.</li>
              <li>Keep cash, jewellery, documents and other valuables with you rather than in the vehicle.</li>
            </ul>

            <h2>6. Goods we do not transport</h2>
            <p>
              We do not transport illegal items, explosives, hazardous or flammable materials, or any goods that
              require special licences unless such transport has been separately agreed in writing.
            </p>

            <h2>7. Packing, loading and unloading</h2>
            <p>
              Packing, loading and unloading help depends on your requirement and is confirmed on call before the
              booking. Unless agreed otherwise, the customer is responsible for packing goods suitably for transport.
            </p>

            <h2>8. Delays and circumstances beyond our control</h2>
            <p>
              Traffic, weather, road closures, strikes, government restrictions, vehicle breakdowns and other
              circumstances beyond our reasonable control can affect timing. We will inform you as soon as possible if
              a trip is delayed or needs to be rescheduled.
            </p>

            <h2>9. Liability</h2>
            <p>
              We take reasonable care while handling and transporting your goods. Any liability for loss or damage is
              limited to what is agreed in writing before the trip and to the extent permitted by law. Nothing in
              these terms limits liability that cannot be limited under applicable Indian law.
            </p>

            <h2>10. Website use and intellectual property</h2>
            <p>
              The Jaiswal Tempo Service name, JTS logo, business banner and website content belong to Jaiswal Tempo
              Service. Some photographs on this website are representative stock images used under licence. Please do
              not copy or reuse website content without permission.
            </p>

            <h2>11. Third-party links</h2>
            <p>
              This website links to services such as Google Maps and WhatsApp. Those services are operated by third
              parties under their own terms and privacy policies, and we are not responsible for their content or
              practices.
            </p>

            <h2>12. Governing law</h2>
            <p>
              These terms are governed by the laws of India. Any dispute will be subject to the jurisdiction of the
              courts at Ayodhya, Uttar Pradesh.
            </p>

            <h2>13. Changes and contact</h2>
            <p>
              We may update these terms from time to time; the updated version will appear on this page. For any
              question about these terms, call or WhatsApp{' '}
              <a href={telHref(profile.phone)}>{formatPhoneDisplay(profile.phone)}</a> or write to us at{' '}
              {profile.address_line}, {profile.address_locality}, {profile.address_region}{' '}
              {profile.address_postal_code}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
