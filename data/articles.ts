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
  // Also emit the FAQ as FAQPage markup. Only the first two articles had it; new ones show the questions without it.
  faqMarkup?: true;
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
    faqMarkup: true,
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
    faqMarkup: true,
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
  {
    slug: "best-time-to-visit-tangalle",
    label: "Best time to visit Tangalle",
    title: "Best Time to Visit Tangalle: Month by Month",
    heading: "The best time to visit Tangalle",
    description:
      "When to visit Tangalle, month by month: calm seas from December to April, the south-west monsoon from May to September, and what is good all year.",
    keywords: [
      "best time to visit Tangalle",
      "Tangalle weather by month",
      "Tangalle monsoon",
      "Tangalle in June",
      "south coast Sri Lanka season",
    ],
    published: "2026-12-12",
    updated: "2026-12-12",
    intro:
      "The best time to visit Tangalle for calm sea and swimming is December to April. May to September is the south-west monsoon, with rougher sea, more rain, fewer visitors and lower prices. October and November bring afternoon thunderstorms. Turtles, the lagoon and the temples are worth visiting in every month.",
    sections: [
      {
        heading: "Tangalle's seasons in short",
        body: [
          "Sri Lanka has two monsoons and two gaps between them. The north-east monsoon runs from December to February and brings rain to the north and east of the island, so the south coast is dry and calm. The first inter-monsoon is March and April. The south-west monsoon runs from about May to September. The second inter-monsoon, October and November, brings thunderstorms across the whole island.",
        ],
      },
      {
        heading: "December to April: calm sea in Tangalle",
        body: [
          "This is the dry season on the south coast and the busiest time in Tangalle. The sea in the sheltered bays is at its calmest, so it is the best time to swim at Goyambokka and to walk the sandbar to Blue Beach Island. It is also the main surf season at Hiriketiya. Book early for the Christmas and New Year weeks.",
        ],
        link: ["/guides/goyambokka-beach", "Goyambokka Beach guide"],
      },
      {
        heading: "May to September: the south-west monsoon in Tangalle",
        body: [
          "The south-west monsoon brings its heaviest rain to the south-west coast and the hills. Tangalle, further east, often has showers rather than whole days of rain, but the sea is rough and swimming from open beaches is unsafe. Prices are lower and there are fewer visitors. The Hummanaya Blowhole is at its strongest in these months, and the lagoon stays flat for kayaking.",
        ],
        link: ["/guides/hummanaya-blowhole", "Hummanaya Blowhole guide"],
      },
      {
        heading: "October and November: storms, and Yala's closure",
        body: [
          "The second inter-monsoon brings heavy afternoon and evening thunderstorms, with mornings that are often clear. Plan outings early. Parts of Yala National Park close around September and October each year; in 2026, Blocks 1 and 2 closed from 14 September to 15 October. Udawalawe stays open, and elephants are seen on almost every safari there.",
        ],
        link: ["/guides/udawalawe-safari-day-trip", "Udawalawe safari guide"],
      },
      {
        heading: "What is good in Tangalle all year",
        body: [
          `Turtles come ashore to nest at Rekawa, ${km("rekawa-turtle-watching")} km from our gate, in every month, most often from about April to July. The lagoon is sheltered whatever the sea is doing. The rock temple at Mulkirigala and the village temples are worth a morning in any season.`,
        ],
        link: ["/guides/rekawa-turtle-watching", "Rekawa turtle watching guide"],
      },
    ],
    faq: [
      {
        q: "What is the best month to visit Tangalle?",
        a: "January to March usually has the calmest sea and the least rain. December and April are also good, though Christmas and New Year are the busiest weeks.",
      },
      {
        q: "Can you swim in Tangalle in June?",
        a: "Not safely from open beaches: the south-west monsoon makes the sea rough. Sheltered spots are calmer, but there are no lifeguards. The lagoon is flat for kayaking.",
      },
      {
        q: "When is Yala National Park closed?",
        a: "Parts of Yala close for a few weeks each year in the dry season, around September and October. In 2026, Blocks 1 and 2 closed from 14 September to 15 October. Check before you book a safari.",
      },
      {
        q: "Is it worth visiting Tangalle in the monsoon?",
        a: "Yes, if swimming in the sea is not the main reason for the trip. Prices are lower, beaches are quiet, the blowhole is strongest and turtles still nest.",
      },
    ],
    sources: [
      { name: "World Bank Climate Knowledge Portal: Sri Lanka climatology", url: "https://climateknowledgeportal.worldbank.org/node/3819" },
      { name: "Department of Census and Statistics: Statistical Abstract 2024, climate", url: "https://www.statistics.gov.lk/abstract2024/chapter1" },
      { name: "Sri Lanka Tourism: weather", url: "https://www.srilanka.travel/weather" },
      { name: "Newswire: Yala Blocks 1 and 2 closed", url: "https://www.newswire.lk/2026/09/14/yala-national-park-blocks-1-and-2-closed-to-tourists-from-today/" },
      { name: "Newsfirst: Yala Blocks 1 and 2 to close temporarily", url: "https://newsfirst.lk/2026/09/07/yala-national-park-blocks-1-and-2-to-close-temporarily-from-september-14" },
    ],
  },
  {
    slug: "tangalle-itinerary-3-days",
    label: "3 days in Tangalle",
    title: "3 Days in Tangalle: A Simple Itinerary",
    heading: "Three days in Tangalle: an itinerary",
    description:
      "A three-day Tangalle itinerary: a sheltered beach and the lagoon, a rock temple and nesting turtles, then the blowhole and Hiriketiya. Distances from the lagoon.",
    keywords: [
      "Tangalle itinerary",
      "3 days in Tangalle",
      "things to do in Tangalle",
      "Tangalle day trips",
      "what to do in Tangalle",
    ],
    published: "2026-12-12",
    updated: "2026-12-12",
    intro:
      "Three days is enough to see the best of Tangalle without rushing: one day for the beach and the lagoon, one for the temples and the turtles, and one along the coast to the west. All distances below are by road from Lake View Villa Tangalle, on the lagoon.",
    sections: [
      {
        heading: "Day 1: Goyambokka Beach and the lagoon",
        body: [
          `Start slowly. Goyambokka is a sheltered cove ${km("goyambokka-beach")} km away, a 15-minute walk or a short tuk-tuk ride, and it is calmest from about November to April. Swim in the morning and have lunch on the sand. In the late afternoon, take a guided kayak or boat trip on the lagoon, ${km("tangalle-lagoon-kayaking")} km away; tours last about one and a half to two hours.`,
        ],
        link: ["/guides/tangalle-lagoon-kayaking", "Lagoon kayaking guide"],
      },
      {
        heading: "Day 2: Mulkirigala, Purana Galkanda and Rekawa turtles",
        body: [
          `Leave early for Mulkirigala Rock Temple, ${km("mulkirigala-rock-temple")} km inland. The climb is a little over 500 steps and is best done before 9 am, before the heat. On the way back, stop at Purana Galkanda Viharaya, a quiet village temple ${km("purana-galkanda-viharaya")} km from the villa. Rest in the afternoon. After dark, go to Rekawa, ${km("rekawa-turtle-watching")} km east, to watch sea turtles come ashore; visits start from about 8 pm and can involve a wait.`,
        ],
        link: ["/guides/mulkirigala-rock-temple", "Mulkirigala Rock Temple guide"],
      },
      {
        heading: "Day 3: Hummanaya Blowhole, Hiriketiya and Blue Beach Island",
        body: [
          `Head west along the coast. The Hummanaya Blowhole is ${km("hummanaya-blowhole")} km away, and a ten-minute walk up steps leads to a fenced platform. Continue to Hiriketiya, ${km("hiriketiya-beach")} km from the villa, for a swim, a surf lesson or lunch at a café. On the way back, stop at Blue Beach Island at low tide to walk the sandbar.`,
        ],
        link: ["/guides/hiriketiya-beach", "Hiriketiya Beach guide"],
      },
      {
        heading: "With an extra day: a safari or birds",
        body: [
          `Yala National Park, ${km("yala-safari-day-trip")} km away, gives the best chance of seeing a leopard; leave about 4 am for a morning safari. Udawalawe, ${km("udawalawe-safari-day-trip")} km away, is the place for elephants. For something quieter, Kalametiya Bird Sanctuary is ${km("kalametiya-bird-sanctuary")} km east and best at dawn.`,
        ],
        link: ["/guides/yala-safari-day-trip", "Yala safari guide"],
      },
      {
        heading: "Getting around Tangalle",
        body: [
          "Tuk-tuks are everywhere and are the easiest way to reach the beaches. They have no meters, so agree the fare before you get in. For the temple day, the safaris and the coast day, a car with a driver is more comfortable. The family already books drivers for airport pickups, so ask on WhatsApp.",
        ],
        link: ["/#dates", "Ask about your dates"],
      },
    ],
    faq: [
      {
        q: "Is three days in Tangalle enough?",
        a: "Three days covers the main sights: a sheltered beach, the lagoon, Mulkirigala, the Rekawa turtles, the blowhole and Hiriketiya. Add a fourth day for a Yala or Udawalawe safari.",
      },
      {
        q: "Do I need a car in Tangalle?",
        a: "No. Tuk-tuks reach every beach and the town. A car with a driver is easier for the temple, the safaris and a full day along the coast.",
      },
    ],
  },
  {
    slug: "tangalle-with-kids",
    label: "Tangalle with kids",
    title: "Tangalle with Kids: Beaches, Turtles and a Villa",
    heading: "Tangalle with kids",
    description:
      "Tangalle with children: the calmest beach, lagoon kayaking, the blowhole, turtles at night and elephants at Udawalawe, plus a villa with a cot and a garden.",
    keywords: [
      "Tangalle with kids",
      "Tangalle for families",
      "family holiday Tangalle",
      "family villa Tangalle",
      "things to do in Tangalle with children",
    ],
    published: "2026-12-12",
    updated: "2026-12-12",
    intro:
      "Tangalle is a good place for a family holiday: it is quieter than the beaches further west, it has a sheltered bay for swimming, and most outings are short drives. The notes below come from hosting families on the lagoon, and say which outings suit young children and which suit older ones.",
    sections: [
      {
        heading: "The calmest beach for children: Goyambokka",
        body: [
          `Goyambokka is a small cove held between headlands, ${km("goyambokka-beach")} km from the villa. From about November to April the water is usually calm enough for children to paddle. From May to September it can be unsafe. There are no lifeguards, so keep children within arm's reach.`,
        ],
        link: ["/guides/goyambokka-beach", "Goyambokka Beach guide"],
      },
      {
        heading: "Lagoon kayaking with children",
        body: [
          `The lagoon is flat and sheltered, so it suits beginners and children. Guides use double kayaks, so a child can sit with a parent. Tours last about one and a half to two hours; book the day before.`,
        ],
        link: ["/guides/tangalle-lagoon-kayaking", "Lagoon kayaking guide"],
      },
      {
        heading: "Hummanaya Blowhole and Rekawa turtles",
        body: [
          `At the Hummanaya Blowhole, ${km("hummanaya-blowhole")} km away, a ten-minute walk up steps leads to a fenced platform. Keep children inside the fence. Turtle watching at Rekawa starts after dark, from about 8 pm, and can mean a long wait, so it suits older children who can stay up and keep quiet. Only red lights are allowed, and no flash.`,
        ],
        link: ["/guides/rekawa-turtle-watching", "Rekawa turtle watching guide"],
      },
      {
        heading: "Elephants at Udawalawe",
        body: [
          `Udawalawe, ${km("udawalawe-safari-day-trip")} km away, is the easiest safari for families: elephants are seen on almost every drive. Next to the park, the Elephant Transit Home feeds orphaned calves at set times each day, which young children usually love. Safaris last three to four hours.`,
        ],
        link: ["/guides/udawalawe-safari-day-trip", "Udawalawe safari guide"],
      },
      {
        heading: "Heat and the shape of the day",
        body: [
          "The middle of the day is hot all year. Plan outings for the early morning and the late afternoon, and spend the hottest hours indoors or in the shade.",
        ],
      },
      {
        heading: "Staying at Lake View Villa Tangalle with children",
        body: [
          `The villa sleeps up to ${guests} people in two air-conditioned bedrooms, each with its own bathroom. A cot is free for children up to two years old, on request. There is a high chair, baby safety gates, board games and puzzles, a playground, a garden, mosquito nets and a washing machine, and kids' meals can be made. The kitchen lets you cook for fussy eaters. There is no pool, and the sea is ${beach} m away.`,
        ],
        link: ["/stays", "See the villa"],
      },
    ],
    faq: [
      {
        q: "Is Tangalle good for families?",
        a: "Yes. It is quieter than the beaches further west, Goyambokka is sheltered from about November to April, and the lagoon, the blowhole and Udawalawe's elephants all suit children.",
      },
      {
        q: "Is Rekawa turtle watching suitable for young children?",
        a: "It suits older children better. Visits start after dark and can involve a long wait in the dark, with only red lights allowed.",
      },
      {
        q: "Does Lake View Villa Tangalle have a cot?",
        a: "Yes. A cot is free for children up to two years old, on request. There is also a high chair and baby safety gates.",
      },
    ],
  },
];
