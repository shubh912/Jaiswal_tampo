import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, Truck } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { Callout, CheckList, SectionIntro, StepList } from '../components/Content';
import { ContactCard, RelatedServices } from '../components/Aside';
import CtaBand from '../components/CtaBand';
import FaqSection from '../components/FaqSection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const GOODS = [
  'Household goods — furniture, cots, almirahs, appliances, boxes and kitchen items',
  'Shop stock, cartons and trading consignments',
  'Office furniture, files and equipment',
  'Single bulky items such as a fridge, washing machine, sofa or bed',
  'Mixed loads that need a tempo, pickup or mini truck',
];

const VEHICLES = [
  {
    name: 'Cargo three-wheeler',
    use: 'Light loads, single appliances and narrow lanes where a bigger truck cannot reach.',
  },
  {
    name: 'Pickup vehicle',
    use: 'Small loads, market stock and short local trips across Ayodhya.',
  },
  {
    name: 'Mini truck (Tata Ace type)',
    use: 'Household shifts, shop stock and medium commercial consignments — the vehicle shown on our banner.',
  },
  {
    name: 'Larger goods truck',
    use: 'Bigger consignments and full house shifts. Arranged on request after JTS understands your load.',
  },
];

const STEPS = [
  {
    title: 'Tell JTS what you are moving',
    text: 'Share a short list of the goods, approximate quantity or size, pickup location, destination and preferred date.',
  },
  {
    title: 'Get a vehicle suggestion and charges',
    text: 'JTS checks availability, suggests a suitable vehicle and shares the charges for your trip on call or WhatsApp.',
  },
  {
    title: 'Confirm the booking',
    text: 'Your booking is confirmed once JTS confirms the vehicle, date and charges with you. The form or WhatsApp message alone is only an enquiry.',
  },
  {
    title: 'Goods are loaded and moved',
    text: 'On the agreed date the vehicle reaches your pickup point, your goods are loaded and transported to the destination.',
  },
];

export default function GoodsTransportation() {
  const site = useSiteData();
  useSeo('goods', site.profile, site.areas);
  const service = SERVICES.find((s) => s.key === 'goods')!;

  return (
    <>
      <PageHero
        eyebrow="Goods Transportation"
        title="Goods Transportation in Ayodhya"
        crumbs={[{ name: 'Goods Transportation', path: '/goods-transportation' }]}
        image={service.image}
        waKey="goods"
        intro={
          <>
            Need to move goods in Ayodhya? Jaiswal Tempo Service (JTS) arranges tempo, pickup and mini truck transport
            for household goods, shop stock and commercial consignments. Tell us what you are moving and JTS will
            suggest the right vehicle and share the charges before you confirm.
          </>
        }
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
          <div>
            <Reveal>
              <SectionIntro
                eyebrow="What we move"
                title="What goods can Jaiswal Tempo Service transport?"
                intro="JTS handles everyday household and commercial loads across Ayodhya. If your load is unusual, describe it on call and JTS will tell you whether a suitable vehicle can be arranged."
              />
              <CheckList items={GOODS} className="mt-5 text-muted" />
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="How it works"
                title="How does goods transportation work?"
                intro="Four simple steps from your first message to delivery."
              />
              <div className="mt-6">
                <StepList steps={STEPS} />
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="Vehicle guide"
                title="Which vehicle is right for your goods?"
                intro="The right vehicle depends on how much you are moving, how bulky it is and where it has to go. JTS suggests one after hearing your requirement."
              />
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {VEHICLES.map((v) => (
                  <li key={v.name} className="card p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-brand-yellow">
                      <Truck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold leading-tight text-navy-950">{v.name}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{v.use}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="Before you call"
                title="What information helps get an accurate quote?"
                intro="The more clearly JTS understands your load, the easier it is to suggest a vehicle and share charges."
              />
              <CheckList
                className="mt-5 text-muted"
                items={[
                  'Pickup address and destination address, with a nearby landmark if helpful',
                  'A short list of goods with approximate quantity or size',
                  'Preferred date and time for the move',
                  'Floor details and whether a lift is available at either end',
                  'Whether you need any loading or unloading help',
                ]}
              />
              <div className="mt-6">
                <Callout tone="warn" title="An enquiry is not a confirmed booking">
                  The enquiry form and WhatsApp messages only share your requirement. Your booking is confirmed when
                  Jaiswal Tempo Service confirms the vehicle, date and charges with you.
                </Callout>
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <div className="card p-6 sm:p-7">
                <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
                  How do I book goods transportation in Ayodhya?
                </h2>
                <p className="mt-2 leading-relaxed text-muted">
                  Call or WhatsApp +91 63062 81618 with your pickup location, destination, goods details and preferred
                  date. You can also send the enquiry form and JTS will get back to you with the vehicle details and
                  charges.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link to="/contact?service=goods#enquiry" className="btn btn-red">
                    Send a goods enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/house-shifting" className="btn btn-outline">
                    <PackageCheck className="h-4 w-4" aria-hidden="true" /> Moving a whole house?
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <ContactCard waKey="goods" />
            <RelatedServices currentKey="goods" />
          </aside>
        </div>
      </section>

      <FaqSection
        id="goods-faqs"
        categories={['goods', 'booking']}
        eyebrow="Goods transport FAQs"
        title="Goods transportation: questions answered"
        intro="Common questions about moving goods with Jaiswal Tempo Service in Ayodhya."
      />

      <CtaBand
        serviceKey="goods"
        eyebrow="Move your goods"
        title="Need to move goods in Ayodhya?"
        text="Share your pickup location, destination and a short list of goods. Jaiswal Tempo Service will confirm the vehicle, availability and charges with you directly."
      />
    </>
  );
}
