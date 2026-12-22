import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, Sofa } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { Callout, CheckList, SectionIntro, StepList } from '../components/Content';
import { ContactCard, RelatedServices } from '../components/Aside';
import CtaBand from '../components/CtaBand';
import FaqSection from '../components/FaqSection';
import PageHero from '../components/PageHero';
import Picture from '../components/Picture';
import Reveal from '../components/Reveal';

const PLAN_STEPS = [
  {
    title: 'List what you are moving',
    text: 'Walk through each room and note the big items (beds, almirah, fridge, washing machine, sofa) and the approximate number of boxes or bags.',
  },
  {
    title: 'Declutter and pack',
    text: 'Set aside things you no longer need, pack room by room, and keep documents, jewellery and valuables with you instead of in the vehicle.',
  },
  {
    title: 'Book the vehicle with JTS',
    text: 'Call or WhatsApp +91 63062 81618 with your item list, addresses, floor details and preferred date. JTS confirms the vehicle and charges with you.',
  },
  {
    title: 'Loading and transport',
    text: 'On the agreed date the vehicle reaches your pickup address. Heavy items are loaded first and fragile items are placed where they will not be crushed.',
  },
  {
    title: 'Delivery and unloading',
    text: 'At the new address, items are unloaded and you can check them as they come off the vehicle.',
  },
];

const HOUSEHOLD_ITEMS = [
  'Beds, cots, mattresses and wardrobes',
  'Sofa sets, chairs, tables and other furniture',
  'Refrigerator, washing machine, television and other appliances',
  'Kitchen utensils, crockery and household boxes',
  'Clothes, books and personal belongings packed in bags or cartons',
  'Shop or home-office items when you are shifting your work setup too',
];

const PACKING_TIPS = [
  'Use strong cartons or crates for fragile items and mark them “FRAGILE”.',
  'Label boxes by room so they are easy to place at the new home.',
  'Empty wardrobes, cupboards and drawers before the vehicle arrives.',
  'Defrost and dry the refrigerator a day before the move, and secure its door.',
  'Tape remote controls and cables to their appliances so they are not misplaced.',
  'Carry cash, documents, medicines and valuables with you.',
];

export default function HouseShifting() {
  const site = useSiteData();
  useSeo('house', site.profile, site.areas);
  const service = SERVICES.find((s) => s.key === 'house')!;

  return (
    <>
      <PageHero
        eyebrow="House Shifting"
        title="House Shifting in Ayodhya"
        crumbs={[{ name: 'House Shifting', path: '/house-shifting' }]}
        image={service.image}
        waKey="house"
        intro={
          <>
            Moving to a new home in Ayodhya? Jaiswal Tempo Service arranges tempo and mini truck transport for your
            furniture, appliances, boxes and household goods. Share your item list and addresses, and JTS will
            suggest a suitable vehicle and confirm the charges before your shift.
          </>
        }
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
          <div>
            <Reveal>
              <SectionIntro
                eyebrow="Plan your shift"
                title="How do I plan a house shift in Ayodhya?"
                intro="A house shift goes smoothly when the vehicle, packing and timing are decided before the moving day. Here is a simple way to plan yours."
              />
              <div className="mt-6">
                <StepList steps={PLAN_STEPS} />
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <div className="grid gap-6 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-2 sm:items-center sm:p-7">
                <div>
                  <p className="eyebrow text-brand-red">Household goods</p>
                  <h2 className="h2 mt-2">What can JTS move during a house shift?</h2>
                  <p className="mt-3 leading-relaxed text-muted">
                    JTS moves everyday household goods. Share your list so a vehicle with the right size and body type
                    can be arranged.
                  </p>
                </div>
                <div className="overflow-hidden rounded-2xl border border-line">
                  <Picture
                    base="family-moving-household-goods-ayodhya"
                    widths={[480, 768, 940]}
                    width={940}
                    height={627}
                    alt="Family packing cardboard boxes for a house shift in Ayodhya"
                    sizes="(min-width: 640px) 320px, 100vw"
                    imgClassName="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
              </div>
              <CheckList items={HOUSEHOLD_ITEMS} className="mt-6 text-muted" />
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="Packing tips"
                title="How should I pack household goods?"
                intro="Good packing protects your belongings and makes loading faster. These simple habits make a noticeable difference."
              />
              <CheckList items={PACKING_TIPS} className="mt-5 text-muted" />
            </Reveal>

            <Reveal className="mt-12">
              <SectionIntro
                eyebrow="Before you book"
                title="What details should I share for a house-shifting booking?"
                intro="These details help JTS suggest the right vehicle and give you a clear idea of time and charges."
              />
              <CheckList
                className="mt-5 text-muted"
                items={[
                  'A list of the main items and an approximate number of boxes',
                  'Pickup address and destination address, with landmarks',
                  'Floor numbers and whether a lift is available at both ends',
                  'Parking space for the tempo or mini truck at both addresses',
                  'Your preferred date and a convenient time window',
                  'Whether you need any packing or loading help',
                ]}
              />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Callout tone="info" title="Packing and loading help">
                  Packing and loading labour depends on your requirement and is confirmed on call. Tell us what you
                  need while booking and JTS will let you know what can be arranged.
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
                  How do I book a house-shifting tempo in Ayodhya?
                </h2>
                <p className="mt-2 leading-relaxed text-muted">
                  Call or WhatsApp +91 63062 81618 with your item list, pickup and destination addresses and preferred
                  date. You can also send the enquiry form and JTS will get back to you with the vehicle details and
                  charges.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link to="/contact?service=house#enquiry" className="btn btn-red">
                    Send a house-shifting enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/tempo-pickup-service" className="btn btn-outline">
                    <Sofa className="h-4 w-4" aria-hidden="true" /> Moving only a few items?
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <ContactCard waKey="house" />
            <div className="card p-6">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-navy-950">
                <Boxes className="h-5 w-5 text-brand-red" aria-hidden="true" /> House-shifting checklist
              </h2>
              <CheckList
                className="mt-4 text-sm text-muted"
                items={[
                  'Item list ready',
                  'Boxes packed and labelled',
                  'Fridge defrosted and dried',
                  'Lift or stairs confirmed',
                  'Parking checked at both ends',
                  'Valuables kept aside',
                ]}
              />
            </div>
            <RelatedServices currentKey="house" />
          </aside>
        </div>
      </section>

      <FaqSection
        id="house-faqs"
        categories={['house-shifting', 'booking']}
        eyebrow="House shifting FAQs"
        title="House shifting: questions answered"
        intro="Common questions about shifting household goods with Jaiswal Tempo Service in Ayodhya."
      />

      <CtaBand
        serviceKey="house"
        eyebrow="Plan your move"
        title="Planning a house shift in Ayodhya?"
        text="Share your item list, addresses and preferred date. Jaiswal Tempo Service will confirm the vehicle, availability and charges with you directly."
      />
    </>
  );
}
