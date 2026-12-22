import { Link } from 'react-router-dom';
import { ArrowRight, BriefcaseBusiness, Store, Truck, Warehouse } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { Callout, CheckList, SectionIntro, StepList } from '../components/Content';
import { ContactCard, RelatedServices } from '../components/Aside';
import CtaBand from '../components/CtaBand';
import FaqSection from '../components/FaqSection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const BUSINESSES = [
  {
    icon: Store,
    title: 'Shops and retailers',
    text: 'New stock from the market or supplier, extra inventory, shop fittings and display units.',
  },
  {
    icon: Warehouse,
    title: 'Traders and distributors',
    text: 'Cartons and consignments moving between godowns, markets and customer locations.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Offices and institutions',
    text: 'Office furniture, files, computers and equipment when you relocate or expand.',
  },
  {
    icon: Truck,
    title: 'Small businesses',
    text: 'One-time or occasional transport when a full-time vehicle is not needed.',
  },
];

const PLANNING_STEPS = [
  {
    title: 'Share the load details',
    text: 'Tell JTS what the consignment contains, how many cartons or items there are, and approximate weight or size if you know it.',
  },
  {
    title: 'Share loading and delivery points',
    text: 'Give the pickup address, delivery address and preferred time window, along with any loading or unloading help available at each end.',
  },
  {
    title: 'Get vehicle and charge details',
    text: 'JTS checks availability, suggests a suitable vehicle and shares the charges on call or WhatsApp.',
  },
  {
    title: 'Confirm and dispatch',
    text: 'Once JTS confirms the vehicle, date and charges with you, the consignment is loaded and moved as agreed.',
  },
];

export default function CommercialTransportation() {
  const site = useSiteData();
  useSeo('commercial', site.profile, site.areas);
  const service = SERVICES.find((s) => s.key === 'commercial')!;

  return (
    <>
      <PageHero
        eyebrow="Commercial Transportation"
        title="Commercial Goods Transportation in Ayodhya"
        crumbs={[{ name: 'Commercial Transportation', path: '/commercial-transportation' }]}
        image={service.image}
        waKey="commercial"
        intro={
          <>
            Jaiswal Tempo Service moves commercial goods for shops, traders, offices and small businesses in Ayodhya.
            Whether it is a one-time consignment or a load you move regularly, share the quantity, route and timing
            and JTS will confirm the vehicle and charges with you.
          </>
        }
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
          <div>
            <Reveal>
              <SectionIntro
                eyebrow="Who we work with"
                title="Which businesses does JTS support?"
                intro="JTS works with local businesses that need goods moved without the cost and responsibility of keeping their own vehicle."
              />
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {BUSINESSES.map((b) => {
                  const Icon = b.icon;
                  return (
                    <li key={b.title} className="card p-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-brand-yellow">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold leading-tight text-navy-950">{b.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{b.text}</p>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="What we move"
                title="What commercial loads can be moved?"
                intro="If you can describe the load, JTS can tell you which vehicle will suit it. Typical commercial loads include:"
              />
              <CheckList
                className="mt-5 text-muted"
                items={[
                  'Cartons and packed stock for shops and traders',
                  'Shop fittings, racks, counters and display units',
                  'Office furniture, files, computers and equipment',
                  'Raw materials and finished goods for small businesses',
                  'Mixed consignments going to more than one delivery point, when agreed in advance',
                ]}
              />
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="How it works"
                title="How do we plan a commercial consignment?"
                intro="A clear brief means fewer surprises on the day of the move."
              />
              <div className="mt-6">
                <StepList steps={PLANNING_STEPS} />
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="One-time or regular"
                title="Can JTS handle regular business transport requirements?"
                intro="Yes — share your route, load and schedule. JTS will confirm whether a one-time or regular arrangement is possible for your requirement, and the charges are agreed in advance for each trip."
              />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Callout tone="tip" title="Helpful details for a business enquiry">
                  Number of cartons or items, approximate weight, pickup and delivery points, preferred time window,
                  and whether loading or unloading help is available at each end.
                </Callout>
                <Callout tone="warn" title="An enquiry is not a confirmed booking">
                  The enquiry form and WhatsApp messages only share your requirement. Your booking is confirmed when
                  JTS confirms the vehicle, date and charges with you.
                </Callout>
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <div className="card p-6 sm:p-7">
                <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
                  How do I arrange commercial goods transport in Ayodhya?
                </h2>
                <p className="mt-2 leading-relaxed text-muted">
                  Call or WhatsApp +91 63062 81618 with your consignment details, loading and delivery points and
                  preferred timing. You can also send the enquiry form and JTS will get back to you with the vehicle
                  details and charges.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link to="/contact?service=commercial#enquiry" className="btn btn-red">
                    Send a business enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/goods-transportation" className="btn btn-outline">
                    Goods transportation details
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <ContactCard waKey="commercial" />
            <RelatedServices currentKey="commercial" />
          </aside>
        </div>
      </section>

      <FaqSection
        id="commercial-faqs"
        categories={['commercial', 'booking']}
        eyebrow="Commercial transport FAQs"
        title="Commercial goods transportation: questions answered"
        intro="Common questions from shops, traders and businesses moving goods with Jaiswal Tempo Service."
      />

      <CtaBand
        serviceKey="commercial"
        eyebrow="Business transport"
        title="Need commercial goods moved in Ayodhya?"
        text="Share your consignment details, loading and delivery points and preferred timing. Jaiswal Tempo Service will confirm the vehicle, availability and charges with you directly."
      />
    </>
  );
}
