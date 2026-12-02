import { LISTING_RATINGS, RATINGS_AS_OF, formatScore } from "./ratings";
// UI copy blocks (unchanged export names for backwards compatibility)

export const HERO_CONTENT = {
  title: "Lake View Villa \n Where Dream Stays Come True.",
  titleParts: ["Lake View Villa", "Where Dream Stays Come True."],
  tagline:
    "Embrace the beauty of Tangalle’s landscapes in a villa that blends elegance, comfort, and serenity. Whether you long for peaceful relaxation or a luxurious space to celebrate life’s moments, Lake View Villa welcomes you with warmth, style, and unforgettable experiences.",
  ctas: ["Book on Booking.com", "Message on WhatsApp"],
} as const;

export const HIGHLIGHTS = [
  "Panoramic lake view",
  "A/C bedrooms",
  "Fast Wi-Fi (~50+ Mbps)",
  "Chef on request",
  "Airport pickups",
  "Free parking",
] as const;

export const EXPERIENCES = [
  "Rekawa turtle beach",
  "Mulkirigala rock temple",
  "Yala safari day trip",
  "Hummanaya blowhole",
] as const;

export const STAYS_INTRO =
  "Message on WhatsApp for the best available rate and instant confirmation.";

export const RATES = [
  {
    season: "Regular Season",
    period: "Jan–Dec",
    nightly: "Contact for rates",
    minNights: 1,
    notes: "Rates vary by dates and length of stay.",
  },
] as const;

export const OFFERS = [
  {
    title: "Direct WhatsApp Enquiry",
    description: "Lowest direct rate with flexible conversation.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Where is Lake View Villa Tangalle located?",
    answer:
      "Lake View Villa Tangalle is located on a serene lagoon in Tangalle, Sri Lanka. It provides panoramic lake views and easy access to beautiful local attractions such as Goyambokka Beach.",
  },
  {
    question: "How do I book a stay at Lake View Villa Tangalle?",
    answer:
      "You can book a stay at Lake View Villa Tangalle by messaging us on WhatsApp for the best available rate and instant confirmation, or you can book directly through our Booking.com or Airbnb listings.",
  },
  {
    question: "Is there air conditioning at the villa?",
    answer:
      "Yes, all bedrooms at Lake View Villa Tangalle are equipped with air conditioning to ensure your comfort during your stay in Sri Lanka.",
  },
  {
    question: "Are meals included, and is there a chef available?",
    answer:
      "While meals are not automatically included, Lake View Villa Tangalle offers a personalized chef service on request. Our chef can prepare delicious local Sri Lankan and international cuisine.",
  },
  {
    question: "Do you provide airport transfers to Tangalle?",
    answer:
      "Yes, Lake View Villa Tangalle offers convenient airport pickup services. Please contact us prior to your arrival to arrange your transfer directly to the villa.",
  },
  {
    question: "What about Wi-Fi speed at the villa?",
    answer:
      "Lake View Villa Tangalle provides fast and reliable Wi-Fi with speeds of approximately 50+ Mbps throughout the property, making it ideal for remote workers and digital nomads.",
  },
  {
    question: "What are the best things to do near Lake View Villa Tangalle?",
    answer:
      "Guests at Lake View Villa Tangalle can easily visit Rekawa turtle beach, explore the Mulkirigala rock temple, take a Yala safari day trip, or see the Hummanaya blowhole.",
  },
  {
    question: "Is Lake View Villa Tangalle a private villa?",
    answer:
      "Yes, Lake View Villa Tangalle is a private vacation rental. Guests enjoy exclusive access to the villa, ensuring a peaceful and serene lagoon stay without the crowds of large hotels.",
  },
  {
    question: "Is Lake View Villa Tangalle family-friendly?",
    answer:
      "Absolutely. Lake View Villa Tangalle is family-friendly, offering spacious rooms, beautiful gardens, and safe surroundings for a memorable family vacation in Sri Lanka.",
  },
  {
    question: "How far is the beach from Lake View Villa Tangalle?",
    answer:
      "The nearest beach is about 650 metres from Lake View Villa Tangalle, roughly a 10-minute walk. The villa itself sits on the lagoon, not on the beachfront. Goyambokka Beach and Silent Beach are a short drive away.",
  },
  {
    question: "What are the check-in and check-out times at Lake View Villa Tangalle?",
    answer:
      "Check-in at Lake View Villa Tangalle is available 24 hours a day; please tell us your arrival time in advance. Check-out is by 11:00.",
  },
  {
    question: "How do guests rate Lake View Villa Tangalle?",
    answer: `As of ${RATINGS_AS_OF}, guests rate Lake View Villa Tangalle ${LISTING_RATINGS.map(
      (r) => `${formatScore(r)} on ${r.platform} (${r.reviews} reviews)`
    ).join(", ")}.`,
  },
] as const;

export const DIRECTIONS = [
  "From Tangalle town, head towards the lagoon area",
  "Follow the coastal road for approximately 3km",
  "Turn left at the Lake View Villa signboard",
  "Call or WhatsApp us for the exact pin location",
] as const;
