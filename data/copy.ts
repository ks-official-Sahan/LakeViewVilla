import { PROPERTY } from "./property";
import { LISTING_RATINGS, RATINGS_AS_OF, formatScore } from "./ratings";
// UI copy blocks (unchanged export names for backwards compatibility)

const o = PROPERTY.occupancy;
const m = PROPERTY.location.nearest_beach_m;

export const HIGHLIGHTS = [
  "Panoramic lake view",
  "A/C bedrooms",
  "Fast Wi-Fi (~50+ Mbps)",
  "Chef on request",
  "Airport pickups",
  "Free parking",
] as const;

// Each answer opens with the fact asked for, so a search engine or an assistant can quote the first sentence.
// The last five answer what people search about Tangalle itself.
export const FAQ_ITEMS = [
  {
    question: "Where is Lake View Villa Tangalle located?",
    answer:
      `Lake View Villa Tangalle is at ${PROPERTY.address.line1}, Tangalle ${PROPERTY.address.postal_code}, on the south coast of Sri Lanka. The house stands on a quiet lagoon, about ${m} metres from the sea and 1.1 km by road from Goyambokka Beach.`,
  },
  {
    question: "How do I book a stay at Lake View Villa Tangalle?",
    answer:
      "Message the family on WhatsApp with your dates and the number of guests; they answer with the rate and confirm the booking. You can also book through our Booking.com or Airbnb listing.",
  },
  {
    question: "Is Lake View Villa Tangalle a private villa?",
    answer:
      `You book the whole upper floor and share it with no other guests: ${o.bedrooms} bedrooms, ${o.bathrooms} bathrooms, a kitchen and a balcony over the lagoon. The host family lives on the ground floor.`,
  },
  {
    question: "Is Lake View Homestay Tangalle the same place?",
    answer:
      "Yes. Some booking sites list Lake View Villa Tangalle as Lake View Homestay or Lake View Home Stay. It is the same house and the same family, in Kadurupokuna South, Tangalle.",
  },
  {
    question: "Does Lake View Villa Tangalle have a kitchen?",
    answer:
      "Yes. The upper floor has its own kitchen with a stove, a fridge, a kettle and a washing machine, and a dining table. You can cook for yourself or ask the family to cook.",
  },
  {
    question: "Does Lake View Villa Tangalle have a swimming pool?",
    answer:
      `No. The villa is on a lagoon and has no pool. The sea is ${m} m away, and Goyambokka Beach, a sheltered bay for swimming, is 1.1 km by road.`,
  },
  {
    question: "How far is Lake View Villa Tangalle from Tangalle town?",
    answer:
      "The villa is 3.3 km from Tangalle bus stand, about 7 minutes by tuk-tuk. The nearest supermarket, Keells, and Tangalle Base Hospital are each 2.6 km away.",
  },
  {
    question: "How many guests does the villa sleep?",
    answer:
      `The villa sleeps ${o.max_guests} guests in ${o.bedrooms} bedrooms. Each bedroom has a king bed, air conditioning and its own bathroom. A cot for a child under two is free on request.`,
  },
  {
    question: "Is there air conditioning at the villa?",
    answer: "Yes. Both bedrooms have air conditioning.",
  },
  {
    question: "Are meals available at the villa?",
    answer:
      "Yes, on request. The family cooks breakfast, rice and curry, and grilled fish from the harbour, and serves it on the terrace. Meals are not included in the room rate. The upper floor also has its own kitchen.",
  },
  {
    question: "How fast is the Wi-Fi at the villa?",
    answer: `The Wi-Fi measures about ${PROPERTY.wifi.speed_mbps} Mbps and reaches every room, which is enough for video calls and remote work.`,
  },
  {
    question: "How far is the beach from Lake View Villa Tangalle?",
    answer:
      `The nearest beach is about ${m} metres from Lake View Villa Tangalle, roughly a 10-minute walk. The villa itself sits on the lagoon, not on the beachfront. Goyambokka Beach and Silent Beach are a short drive away.`,
  },
  {
    question: "What are the check-in and check-out times at Lake View Villa Tangalle?",
    answer:
      "Check-in at Lake View Villa Tangalle is available 24 hours a day; please tell us your arrival time in advance. Check-out is by 11:00.",
  },
  {
    question: "How do I pay, and is there parking?",
    answer: "You pay in cash when you leave. Parking inside the gate is free.",
  },
  {
    question: "Is Lake View Villa Tangalle family-friendly?",
    answer:
      "Yes. Children are welcome and a cot for a child under two is free on request. Pets are allowed too.",
  },
  {
    question: "Do you provide airport transfers to Tangalle?",
    answer:
      "The family can book a driver to meet you at the airport, at an extra charge. Send your flight time on WhatsApp before you travel.",
  },
  {
    question: "How do guests rate Lake View Villa Tangalle?",
    answer: `As of ${RATINGS_AS_OF}, guests rate Lake View Villa Tangalle ${LISTING_RATINGS.map(
      (r) => `${formatScore(r)} on ${r.platform} (${r.reviews} reviews)`
    ).join(", ")}.`,
  },
  {
    question: "What are the best things to do near Lake View Villa Tangalle?",
    answer:
      "Swim at Goyambokka Beach (1.1 km), kayak the lagoon mangroves (5 km), see the Hummanaya blowhole (9.4 km), watch turtles nest at Rekawa (13.6 km) and climb Mulkirigala rock temple (18.2 km). Udawalawe and Yala national parks are day trips. Each has its own guide on this site.",
  },
  {
    question: "Is Tangalle worth visiting?",
    answer:
      "Yes, if you want the south coast without the crowds. Tangalle has long, empty beaches, sheltered swimming coves, a mangrove lagoon, nesting sea turtles and a rock temple inland, and it is a practical base for safaris in Udawalawe and Yala.",
  },
  {
    question: "Is it safe to swim at Tangalle's beaches?",
    answer:
      "It depends on the beach and the month. The long open beaches can be rough, with strong currents, most of all from May to September. The sheltered coves, Goyambokka and Silent Beach, are usually calm from about November to April. No beach here has lifeguards, so ask locally before you swim.",
  },
  {
    question: "When is the best time to visit Tangalle?",
    answer:
      "December to April is the dry season on the south coast, with the calmest sea; it is also the busiest time. From May to September the south-west monsoon brings rougher sea and more rain, lower prices and fewer visitors. Turtles nest at Rekawa all year.",
  },
  {
    question: "How do I get from Colombo to Tangalle?",
    answer:
      "Tangalle is about 185 km from Colombo by road, and 212 km from the international airport. The Southern Expressway runs to the Beliatta exit, about 10 km from Tangalle, so the drive takes two and a half to three hours from the city and three to three and a half from the airport. Expressway buses run from Makumbura, at Kottawa, to Tangalle.",
  },
  {
    question: "Is there a train to Tangalle?",
    answer:
      "No. The nearest station is Beliatta, about 8 km from Tangalle, at the end of the coast line from Colombo. Trains from Colombo Fort take about four to five hours, and a tuk-tuk covers the rest.",
  },
] as const;

// Road distances from the villa's map pin, read from Google Maps on 11 December 2026.
export const TOWN = [
  ["Keells supermarket", 2.6, "about 5 minutes by road"],
  ["Tangalle Base Hospital", 2.6, "about 5 minutes by road"],
  ["Tangalle bus stand", 3.3, "about 7 minutes by road"],
] as const;

export const DIRECTIONS = [
  "From Tangalle bus stand, take the Matara road (A2) west, towards Goyambokka",
  "The villa is 3.3 km from the bus stand, about 7 minutes by tuk-tuk",
  "Turn left at the Lake View Villa signboard",
  "Call or WhatsApp us for the exact pin location",
] as const;
