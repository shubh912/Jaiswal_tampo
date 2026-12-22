import { Link } from 'react-router-dom';
import { ArrowRight, PackageOpen, Refrigerator, ShoppingBag, Sofa, Store, Truck } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { Callout, CheckList, SectionIntro, StepList } from '../components/Content';
import { ContactCard, RelatedServices } from '../components/Aside';
import CtaBand from '../components/CtaBand';
import FaqSection from '../components/FaqSection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const PICKUP_USES = [
  {
    icon: Refrigerator,
    title: 'Single appliances',
    text: 'A fridge, washing machine, cooler or television moving from one address to another.',
  },
  {
    icon: Sofa,
    title: 'Furniture and single items',
    text: 'A bed, sofa, table, almirah or chair set that needs a quick pickup and drop.',
  },
  {
    icon: ShoppingBag,
    title: 'Market and shop stock',
    text: 'Cartons, bags and stock moved between the market, godown and your shop.',
  },
  {
    icon: Store,
    title: 'Small business loads',
    text: 'Short local trips for traders, offices and service businesses without their own vehicle.',
  },
  {
    icon: PackageOpen,
    title: 'Small household loads',
    text: 'A few boxes, bags and utensils when you do not need a full house-shifting truck.',
  },
  {
    icon: Truck,
    title: 'Short local trips',
    text: 'Quick point-to-point transport within Ayodhya for light and medium loads.',
  },
];

const VEHICLE_CHOICE = [
  { name: 'Cargo three-wheeler', best: 'Very light loads and single items, especially in narrow lanes.' },
  { name: 'Pickup vehicle', best: 'Small loads and short trips where a mini truck is more than you need.' },
  { name: 'Mini truck (Tata Ace type)', best: 'Medium loads — a small house shift, shop stock or several appliances.' },
  { name: 'Larger goods truck', best: 'Bigger loads and full house shifts, arranged on request.' },
];

const BOOKING_STEPS = [
  {
    title: 'Tell JTS what you need to move',
    text: 'Call or WhatsApp +91 63062 81618 with the item or load, pickup location, destination and preferred date.',
  },
  {
    title: 'Get a vehicle suggestion and charges',
    text: 'JTS checks availability, suggests a suitable pickup or tempo and shares the charges for your trip.',
  },
  {
    title: 'Confirm the booking',
    text: 'Your booking is confirmed once JTS confirms the vehicle, date and charges with you. The website form or WhatsApp message alone is only an enquiry.',
  },
  {
    title: 'Pickup and delivery',
    text: 'On the agreed date the vehicle reaches your pickup point and your goods are delivered to the destination.',
  },
];

export default function TempoPickup() {
  const site = useSiteData();
  useSeo('pickup', site.profile, site.areas);
  const service = SERVICES.find((s) => s.key === 'pickup')!;

  return (
    <>
      <PageHero
        eyebrow="Tempo & Pickup Services"
        title="Tempo & Pickup Services in Ayodhya"
        crumbs={[{ name: 'Tempo & Pickup Services', path: '/tempo-pickup-service' }]}
        image={service.image}
        waKey="pickup"
        intro={
          <>
            Need a tempo or pickup for a small load? Jaiswal Tempo Service handles all types of pickup requirements in
            Ayodhya — a single fridge, a few boxes, shop stock or a short local trip. Tell us what you need to move
            and JTS will suggest the right vehicle and confirm the charges.
          </>
        }
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
          <div>
            <Reveal>
              <SectionIntro
                eyebrow="All types of pickup"
                title="What pickup and tempo services does JTS provide?"
                intro="If you have something to move and it does not need a full-size truck, a pickup or tempo is usually the practical choice. Common requirements include:"
              />
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {PICKUP_USES.map((u) => {
                  const Icon = u.icon;
                  return (
                    <li key={u.title} className="card p-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold leading-tight text-navy-950">{u.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{u.text}</p>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="Vehicle guide"
                title="Which vehicle should I choose for a small load?"
                intro="For light loads and narrow lanes, a cargo three-wheeler or small pickup can work well. For larger household or commercial loads, a mini truck is usually more suitable. JTS suggests a vehicle after hearing your requirement."
              />
              <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                <table className="w-full text-left text-[15px]">
                  <caption className="sr-only">Vehicle types and the loads they suit best</caption>
                  <thead className="bg-navy-950 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                        Vehicle
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                        Best for
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line bg-white">
                    {VEHICLE_CHOICE.map((v) => (
                      <tr key={v.name}>
                        <th scope="row" className="px-4 py-3.5 align-top font-semibold text-navy-950 sm:px-5">
                          {v.name}
                        </th>
                        <td className="px-4 py-3.5 align-top text-muted sm:px-5">{v.best}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-muted">
                Vehicle availability depends on your load, location and date. Confirm with JTS on call or WhatsApp.
              </p>
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="Single items"
                title="Can I book a pickup for a single item?"
                intro="Yes. Pickup services cover single items such as a fridge, washing machine, cot or sofa. Share the item size, pickup and destination addresses and preferred date so the right vehicle can be sent."
              />
              <CheckList
                className="mt-5 text-muted"
                items={[
                  'Measure the item or tell JTS its approximate size',
                  'Mention the floor and whether a lift is available',
                  'Tell us about narrow lanes or parking limits at either address',
                  'Mention if the item is fragile or needs extra care while loading',
                ]}
              />
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="How to book"
                title="How do I book a tempo or pickup in Ayodhya?"
                intro="Booking takes one call or WhatsApp message."
              />
              <div className="mt-6">
                <StepList steps={BOOKING_STEPS} />
              </div>
              <div className="mt-6">
                <Callout tone="warn" title="An enquiry is not a confirmed booking">
                  The enquiry form and WhatsApp messages only share your requirement. Your booking is confirmed when
                  Jaiswal Tempo Service confirms the vehicle, date and charges with you.
                </Callout>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contact?service=pickup#enquiry" className="btn btn-red">
                  Send a pickup enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/service-areas" className="btn btn-outline">
                  Check service areas
                </Link>
              </div>
            </Reveal>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <ContactCard waKey="pickup" />
            <RelatedServices currentKey="pickup" />
          </aside>
        </div>
      </section>

      <FaqSection
        id="pickup-faqs"
        categories={['pickup', 'booking']}
        eyebrow="Pickup FAQs"
        title="Tempo and pickup services: questions answered"
        intro="Common questions about booking a tempo or pickup with Jaiswal Tempo Service in Ayodhya."
      />

      <CtaBand
        serviceKey="pickup"
        eyebrow="Book a pickup"
        title="Need a tempo or pickup in Ayodhya?"
        text="Tell us what you need to move, where from and where to. Jaiswal Tempo Service will confirm the vehicle, availability and charges with you directly."
      />
    </>
  );
}
