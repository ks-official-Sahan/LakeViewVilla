// Articles about Tangalle itself: where to stay and how to get here.
// Each one also needs a three-line app/<slug>/page.tsx. Bump `updated` when the text changes.
import { GUIDES } from "./guides";
import { PROPERTY } from "./property";

export type Article = {
  // The page lives at /<slug>.
  slug: string;
  // The short name in menus, the search result title, and the heading on the page.
  label: string;
  title: string;
  heading: string;
  description: string;
  // What people search for that the page answers.
  keywords: string[];
  published: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[]; link?: readonly [href: string, label: string] }[];
  faq: { q: string; a: string }[];
  // Where the facts come from, when they are not our own.
  sources?: { name: string; url: string }[];
};

const km = (slug: string) => GUIDES.find((g) => g.slug === slug)!.distanceKm;
const guests = PROPERTY.occupancy.max_guests;
const beach = PROPERTY.location.nearest_beach_m;

export const ARTICLES: Article[] = [
  {
    slug: "villas-in-tangalle",
    label: "Villas in Tangalle",
    title: "Villas in Tangalle: Beach, Lagoon or Rekawa?",
    heading: "Villas in Tangalle: where to stay",
    description:
      "Where to stay in Tangalle: the town beach, the sheltered coves, Marakolliya and Rekawa, or the lagoon. What each area is like and which villa suits it.",
    keywords: [
      "villas in Tangalle",
      "where to stay in Tangalle",
      "best area to stay in Tangalle",
      "Tangalle lagoon villa",
      "family villa Tangalle",
    ],
    published: "2026-12-11",
    updated: "2026-12-11",
    intro:
      "Tangalle has four areas to stay in: the town beach, the sheltered coves to the west, the empty beaches to the east, and the lagoon behind the coast. Each suits a different kind of villa and a different kind of trip.",
    sections: [
      {
        heading: "Tangalle town and Medaketiya Beach",
        body: [
          "Medaketiya is the long, open beach that runs east from the fishing harbour. Guesthouses, cabanas and small restaurants line the road behind the sand, and the town, the bus stand and the market are a short walk away. The sea is open here and is often too rough for swimming. Stay here if you want to walk to everything and are happy to travel to a calmer bay to swim.",
        ],
      },
      {
        heading: "The coves west of town: Goyambokka and Silent Beach",
        body: [
          "West of the town the coast breaks into small bays held between rocky headlands. The headlands shelter the water, so these are the calmest places to swim in Tangalle. Resort hotels and several of the larger staffed villas sit on or near these coves and further west towards Mawella. Stay here if swimming from the door matters most and the budget is larger.",
        ],
        link: ["/guides/goyambokka-beach", "Goyambokka Beach guide"],
      },
      {
        heading: "Marakolliya and Rekawa",
        body: [
          `East of Medaketiya the beach grows wide and empty, with mangrove lagoon behind it. Rekawa, ${km("rekawa-turtle-watching")} km from our gate, is where sea turtles come ashore to nest. Places to stay are few and far apart, and the town is a tuk-tuk ride away. The sea is open and can be rough. Stay here for quiet, turtles and long walks on the sand.`,
        ],
        link: ["/guides/rekawa-turtle-watching", "Rekawa turtle watching guide"],
      },
      {
        heading: "The lagoon side: Kadurupokuna",
        body: [
          `Behind the coast, a quiet lagoon lies among palms and village lanes. Villas here face still water and birds instead of surf, and nights are quiet. You do not step from the garden onto sand: from Lake View Villa Tangalle the sea is ${beach} m away and Goyambokka Beach is ${km("goyambokka-beach")} km by road. Stay here for calm, shade, and a family home instead of a resort.`,
        ],
        link: ["/stays", "Lake View Villa Tangalle"],
      },
      {
        heading: "How to choose a villa in Tangalle",
        body: [
          `Start with the group. Eight or more people need one of the large staffed villas on the beach, and those are booked through villa agencies. Two to four people have more choice: a cabana by the sand, a small private villa, or a family-hosted villa such as ours, which sleeps ${guests}.`,
          "Then decide what the days are for. To swim every day, stay near the western coves. For turtles and empty sand, stay east. For quiet, a kitchen and home cooking, with the beaches a short tuk-tuk ride away, stay by the lagoon. From May to September the open beaches are rough, so a sheltered cove or the lagoon suits those months better.",
          "Ask about the pool before you book. Most large beach villas have one. Lake View Villa Tangalle does not: guests swim at Goyambokka.",
        ],
      },
    ],
    faq: [
      {
        q: "Which area of Tangalle is best to stay in?",
        a: "It depends on what you want. The coves west of town, such as Goyambokka, have the calmest swimming. Medaketiya is closest to the town and its restaurants. Marakolliya and Rekawa are the quietest beaches. The lagoon side is calm and shaded, a short ride from the beaches.",
      },
      {
        q: "What kinds of villas are there in Tangalle?",
        a: "Three kinds. Large staffed beachfront villas, usually with a pool, for groups. Small private villas and cabanas near the beaches. Family-hosted villas, where the owners live on the property and cook on request.",
      },
      {
        q: "Tangalle or Mirissa: which is better?",
        a: "They suit different trips. Mirissa is a small, lively bay with beach bars and whale-watching boats from about December to April. Tangalle is quieter and more spread out, with long empty beaches, sheltered coves and turtle nesting at Rekawa. They are about 46 km apart, so one makes a day trip from the other.",
      },
      {
        q: "Is there a small villa in Tangalle for a family of four?",
        a: `Yes. Lake View Villa Tangalle sleeps ${guests} in two air-conditioned king bedrooms, each with its own bathroom, with a kitchen and a balcony over the lagoon. One booking takes the whole upper floor.`,
      },
    ],
  },
  {
    slug: "getting-to-tangalle",
    label: "Getting to Tangalle",
    title: "How to Get to Tangalle: Airport, Car, Bus, Train",
    heading: "How to get to Tangalle",
    description:
      "How to get to Tangalle from Colombo airport and the city: by car on the Southern Expressway, by expressway bus, or by train to Beliatta. Distances and times.",
    keywords: [
      "how to get to Tangalle from Colombo",
      "Colombo airport to Tangalle",
      "bus from Colombo airport to Tangalle",
      "train to Tangalle",
      "Tangalle to Mirissa",
      "Tangalle to Ella",
    ],
    published: "2026-12-11",
    updated: "2026-12-11",
    intro:
      "Tangalle is on Sri Lanka's south coast, about 185 km from Colombo and 212 km from the international airport. Most visitors come by car on the Southern Expressway in about three hours. Expressway buses, and a train to nearby Beliatta, cost less and take longer.",
    sections: [
      {
        heading: "From Colombo airport by car",
        body: [
          "Bandaranaike International Airport (CMB) is about 212 km from Tangalle by road. The route is expressway almost all the way: the airport expressway (E03), the Outer Circular Expressway (E02) and the Southern Expressway (E01) to the Beliatta exit, then about 10 km of ordinary road into Tangalle. Allow three to three and a half hours.",
          "A private transfer is the simplest way after a long flight. Prices change with the season and the vehicle, so ask for a quote for your date. The family can arrange a driver to meet you at the airport: send your flight time on WhatsApp.",
        ],
      },
      {
        heading: "From Colombo city by car",
        body: [
          "Colombo is about 185 km from Tangalle. The Southern Expressway starts at Kottawa on the edge of the city, and the drive takes two and a half to three hours.",
        ],
      },
      {
        heading: "By bus",
        body: [
          "Expressway buses run to Tangalle from the Makumbura Multimodal Centre at Kottawa, on the edge of Colombo. The route is EX1-39; the published timetable shows about one bus an hour through the day and a journey of about two hours. A luxury bus links the airport with Makumbura, so the trip from the airport needs one change.",
          "Slower buses follow the coast road from Colombo through Galle, Mirissa and Matara to Tangalle. Timetables and fares change, so check at the bus stand before you travel.",
        ],
      },
      {
        heading: "By train",
        body: [
          "Tangalle has no railway station. The coast line from Colombo ends at Beliatta, about 8 km from Tangalle, on a stretch that opened in April 2019. A few trains a day run from Colombo Fort to Beliatta and take about four to five hours. From the station it is a short tuk-tuk ride to the town or the villa.",
        ],
      },
      {
        heading: "From Mattala airport",
        body: [
          "Mattala Rajapaksa International Airport (HRI) is the nearer airport, about 60 km and an hour from Tangalle. It has very few flights: a small number of seasonal and charter services in winter. Almost all visitors fly into Colombo.",
        ],
      },
      {
        heading: "From other places in Sri Lanka",
        body: [
          "By road, Tangalle is about 36 km from Matara (40 minutes), 46 km from Mirissa (50 minutes), 76 km from Galle (a little over an hour) and 138 km from Ella (about two hours twenty). These are map times for a clear road, so allow more.",
          `Yala National Park is ${km("yala-safari-day-trip")} km from our gate and Udawalawe National Park is ${km("udawalawe-safari-day-trip")} km, so either works as a stop on the way in or out, or as a day trip.`,
        ],
        link: ["/guides", "Places to visit from Tangalle"],
      },
      {
        heading: "Arriving in Tangalle",
        body: [
          "The bus stand is in the centre of the town. Tuk-tuks wait there; they have no meters, so agree the fare before you set off. Lake View Villa Tangalle is 3.3 km from the bus stand, about 7 minutes. Tell us when you arrive and the family can call a tuk-tuk or a driver for you.",
        ],
        link: ["/visit", "Map and directions to the villa"],
      },
    ],
    faq: [
      {
        q: "How far is Tangalle from Colombo airport?",
        a: "Tangalle is about 212 km from Bandaranaike International Airport by road. The drive takes three to three and a half hours, almost all of it on expressways.",
      },
      {
        q: "Is there a train to Tangalle?",
        a: "No. The nearest station is Beliatta, about 8 km from Tangalle, at the end of the coast line from Colombo. Trains from Colombo Fort take about four to five hours.",
      },
      {
        q: "Is there a direct bus from Colombo to Tangalle?",
        a: "Yes. Expressway buses run from the Makumbura Multimodal Centre at Kottawa to Tangalle in about two hours, and slower buses follow the coast road through Galle and Matara.",
      },
      {
        q: "How far is Mirissa from Tangalle?",
        a: "Mirissa is about 46 km from Tangalle, around 50 minutes by road.",
      },
    ],
    sources: [
      { name: "Rome2rio: Colombo airport to Tangalle", url: "https://www.rome2rio.com/s/Colombo-Airport-CMB/Tangalle" },
      { name: "Wikipedia: E01 Southern Expressway", url: "https://en.wikipedia.org/wiki/E01_expressway_(Sri_Lanka)" },
      { name: "Highway Bus: Makumbura to Tangalle timetable", url: "https://highwaybus.lk/makumbura-timetable.php?origin=Makumbura&destination=Tangalle" },
      { name: "Newswire: airport to Makumbura bus service", url: "https://www.newswire.lk/2026/06/01/katunayake-airport-makumbura-luxury-bus-service-resumes/" },
      { name: "The Man in Seat 61: trains in Sri Lanka", url: "https://www.seat61.com/SriLanka.htm" },
      { name: "Daily FT: Mattala airport", url: "https://www.ft.lk/top-story/SLTDA-unveils-Mattala-game-plan-From-world-s-emptiest-airport-to-ideal-alternative/26-788662" },
      { name: "Rough Guides: Tangalla and around", url: "https://www.roughguides.com/sri-lanka/south/tangalla-around/" },
    ],
  },
];
