// Canonical FAQ content. These rows are seeded into the Supabase `faqs` table
// and are also used to generate llms.txt at build time. The website reads
// FAQs from the database (via /api/site); edit rows in Supabase or the Owner
// Dashboard to change what appears on the site.

export const SEED_FAQS = [
  {
    question: 'What services does Jaiswal Tempo Service provide?',
    answer:
      'Jaiswal Tempo Service (JTS) provides goods transportation, house shifting, commercial goods transportation and all types of pickup and tempo services in Ayodhya, Uttar Pradesh.',
    category: 'general',
    sort_order: 1,
  },
  {
    question: 'Where is Jaiswal Tempo Service based?',
    answer:
      'JTS is based in Ayodhya (Faizabad), Uttar Pradesh, at Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, PIN 224001. Call or WhatsApp +91 63062 81618 to confirm directions before visiting.',
    category: 'general',
    sort_order: 2,
  },
  {
    question: 'Which areas does JTS serve?',
    answer:
      'JTS is based in Ayodhya. Share your pickup and destination locations and JTS will confirm whether the trip can be covered. Outstation requirements are considered on request.',
    category: 'general',
    sort_order: 3,
  },
  {
    question: "What are Jaiswal Tempo Service's business hours?",
    answer:
      'Business hours are not published yet. Call or WhatsApp +91 63062 81618 to check current timings and availability before planning your trip.',
    category: 'general',
    sort_order: 4,
  },
  {
    question: 'How do I book a tempo or pickup in Ayodhya?',
    answer:
      'Call or WhatsApp +91 63062 81618 with your pickup location, destination, details of the goods and preferred date. You can also send the enquiry form on this website. JTS checks vehicle availability and confirms the booking with you.',
    category: 'booking',
    sort_order: 5,
  },
  {
    question: 'How much does a tempo or pickup cost in Ayodhya?',
    answer:
      'The charge depends on the vehicle type, distance, quantity and type of goods, and any loading or unloading help you need. JTS shares the rate for your specific requirement on call or WhatsApp, so ask for a quote before booking.',
    category: 'booking',
    sort_order: 6,
  },
  {
    question: 'Is my booking confirmed when I send the enquiry form or a WhatsApp message?',
    answer:
      'No. The enquiry form and WhatsApp message only share your requirement. Your booking is confirmed only when Jaiswal Tempo Service replies and confirms the vehicle, date and charges with you.',
    category: 'booking',
    sort_order: 7,
  },
  {
    question: 'What details should I keep ready before calling?',
    answer:
      'Keep the pickup address, destination address, a short list of goods with approximate quantity or size, preferred date and time, and details of lifts or stairs at both ends. This helps JTS suggest the right vehicle and give clear details.',
    category: 'booking',
    sort_order: 8,
  },
  {
    question: 'Can JTS move household goods during a house shift?',
    answer:
      'Yes. JTS moves household goods such as furniture, appliances, boxes, utensils and other belongings. Share your item list, addresses and preferred date so a suitable vehicle can be suggested.',
    category: 'house-shifting',
    sort_order: 9,
  },
  {
    question: 'Does JTS provide packing and loading labour for house shifting?',
    answer:
      'Packing and loading help depends on your requirement and is confirmed on call. Tell us what you need while booking and JTS will let you know what can be arranged for your shift.',
    category: 'house-shifting',
    sort_order: 10,
  },
  {
    question: 'How much time does a house shift take?',
    answer:
      'Time depends on the number of items, packing, floor access, distance and traffic. JTS gives you an idea of the time needed after understanding your requirement.',
    category: 'house-shifting',
    sort_order: 11,
  },
  {
    question: 'What kind of goods can JTS transport?',
    answer:
      'JTS transports household goods, furniture, appliances, shop stock, cartons and commercial consignments. Share the type and quantity of goods so the right vehicle can be arranged.',
    category: 'goods',
    sort_order: 12,
  },
  {
    question: 'How should I prepare goods for transport?',
    answer:
      'Pack items in strong boxes or bags, label fragile items, empty wardrobes and appliances where possible, and keep valuables and documents with you. Tell JTS about fragile or heavy items in advance.',
    category: 'goods',
    sort_order: 13,
  },
  {
    question: 'Does JTS handle commercial goods for shops and businesses?',
    answer:
      'Yes. JTS handles commercial goods transportation for shops, traders, offices and small businesses. Share the quantity, loading and delivery points and preferred timing.',
    category: 'commercial',
    sort_order: 14,
  },
  {
    question: 'Can JTS handle regular business transport requirements?',
    answer:
      'Share your route, load and schedule. JTS will confirm whether a one-time or regular arrangement is possible for your requirement.',
    category: 'commercial',
    sort_order: 15,
  },
  {
    question: 'Can I book a pickup for a single item?',
    answer:
      'Yes. Pickup services cover single items such as a fridge, washing machine, cot or sofa. Share the item size, pickup and destination addresses and preferred date.',
    category: 'pickup',
    sort_order: 16,
  },
  {
    question: 'Which vehicle is best for a small load?',
    answer:
      'For light loads and narrow lanes, a cargo three-wheeler or small pickup can work well. For larger household or commercial loads, a mini truck is usually more suitable. JTS suggests a vehicle after hearing your requirement.',
    category: 'pickup',
    sort_order: 17,
  },
];
