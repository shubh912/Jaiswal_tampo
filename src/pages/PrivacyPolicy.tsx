import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import PageHero from '../components/PageHero';
import { formatPhoneDisplay, telHref } from '../lib/format';

export default function PrivacyPolicy() {
  const site = useSiteData();
  const { profile } = site;
  useSeo('privacy', profile, site.areas);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        crumbs={[{ name: 'Privacy Policy', path: '/privacy-policy' }]}
        intro="How Jaiswal Tempo Service collects, uses and protects the information you share through this website and WhatsApp."
      />

      <section className="section bg-white">
        <div className="container-x">
          <div className="prose-jts mx-auto max-w-3xl">
            <p className="!mt-0 text-sm font-semibold uppercase tracking-wider text-muted">Last updated: 22 December 2026</p>

            <h2>1. Who we are</h2>
            <p>
              This website is operated by Jaiswal Tempo Service (JTS), a tempo and pickup service based at{' '}
              {profile.address_line}, {profile.address_locality}, {profile.address_region} {profile.address_postal_code},
              India. For any question about this policy or your information, call or WhatsApp{' '}
              <a href={telHref(profile.phone)}>{formatPhoneDisplay(profile.phone)}</a>.
            </p>

            <h2>2. Information you share with us</h2>
            <p>We only collect the information you choose to give us. This includes:</p>
            <ul>
              <li>
                <strong>Enquiry form details:</strong> your name, mobile number, the service you are interested in,
                pickup location, destination, goods description, preferred date and any additional requirements you
                write in the form.
              </li>
              <li>
                <strong>WhatsApp and phone conversations:</strong> the messages and details you share when you contact
                us on WhatsApp or call us, including your phone number.
              </li>
              <li>
                <strong>Technical information:</strong> our hosting provider and database provider may record standard
                request logs (such as IP address, browser type and time of request) to keep the website secure and
                working. For spam protection, the enquiry form stores a one-way hash of your IP address rather than
                the raw address.
              </li>
            </ul>

            <h2>3. How we use your information</h2>
            <ul>
              <li>To respond to your enquiry and understand your transport requirement.</li>
              <li>To arrange a vehicle, confirm availability, and share charges with you.</li>
              <li>To keep a record of enquiries and bookings for our own business records.</li>
              <li>To protect the website against spam, abuse and technical problems.</li>
              <li>To improve the content and usability of this website.</li>
            </ul>
            <p>
              We do not sell your personal information, and we do not use it for third-party advertising.
            </p>

            <h2>4. Consent</h2>
            <p>
              When you submit the enquiry form or contact us on WhatsApp or by phone, you consent to us using your
              details to respond to your enquiry. You can choose not to use the form and simply call us instead.
            </p>

            <h2>5. How your information is stored and protected</h2>
            <p>
              Enquiry details are stored in a password-protected database (Supabase) and are accessible only to the
              owner of Jaiswal Tempo Service through a private dashboard. We take reasonable steps to protect your
              information, but no method of transmission or storage over the internet is completely secure.
            </p>

            <h2>6. Who we share information with</h2>
            <ul>
              <li>
                <strong>Service providers:</strong> our website hosting provider and database provider process data
                on our behalf so the website and enquiry system can work.
              </li>
              <li>
                <strong>WhatsApp:</strong> when you use WhatsApp, your communication is handled by WhatsApp (Meta) under
                its own privacy terms.
              </li>
              <li>
                <strong>Legal requirements:</strong> we may share information if required to do so by law or a valid
                legal request.
              </li>
            </ul>

            <h2>7. Cookies and analytics</h2>
            <p>
              This website does not set advertising cookies. If the owner enables Google Analytics 4 to understand
              how the website is used, Google may set analytics cookies and collect usage information such as pages
              visited and approximate location. You can block cookies in your browser settings at any time.
            </p>

            <h2>8. How long we keep information</h2>
            <p>
              We keep enquiry records for as long as needed for our business records and to respond to your
              requirement, unless you ask us to delete them earlier. You can ask us to delete your enquiry details at
              any time by calling or WhatsApp messaging us.
            </p>

            <h2>9. Your choices</h2>
            <p>
              You can ask us what information we hold about you, request a correction, or ask us to delete it. Call or
              WhatsApp <a href={telHref(profile.phone)}>{formatPhoneDisplay(profile.phone)}</a> with your request and
              the phone number you used when contacting us.
            </p>

            <h2>10. Children’s privacy</h2>
            <p>
              This website is intended for adults arranging transport services. We do not knowingly collect personal
              information from children.
            </p>

            <h2>11. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. Any change will be posted on this page with a new “last
              updated” date.
            </p>

            <h2>12. Contact us</h2>
            <p>
              Jaiswal Tempo Service, {profile.address_line}, {profile.address_locality}, {profile.address_region}{' '}
              {profile.address_postal_code}. Phone and WhatsApp:{' '}
              <a href={telHref(profile.phone)}>{formatPhoneDisplay(profile.phone)}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
