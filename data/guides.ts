// Guides to places near the villa. Distances and drive times are by road
// from the villa's map pin, read from Google Maps in December 2026.
// A new guide also needs a three-line app/guides/<slug>/page.tsx.
export type Guide = {
  slug: string;
  place: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  distanceKm: number;
  drive: string;
  intro: string;
  sections: { heading: string; body: string }[];
  tips: string[];
  faq: { q: string; a: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "goyambokka-beach",
    place: "Goyambokka Beach",
    title: "Goyambokka Beach, Tangalle: A Visitor's Guide",
    description:
      "Goyambokka Beach is a sheltered, palm-lined cove 1.1 km from Lake View Villa Tangalle. What to expect, when to swim and how to get there.",
    image: "/villa/optimized/beach_img_01.webp",
    imageAlt: "Palm-lined beach near Tangalle",
    distanceKm: 1.1,
    drive: "about 3 minutes by road, or a 15-minute walk",
    intro:
      "Goyambokka Beach is a small, palm-lined cove just west of Tangalle town. It is the closest swimming beach to Lake View Villa Tangalle, 1.1 km away by road.",
    sections: [
      {
        heading: "What Goyambokka Beach is like",
        body: "Goyambokka is a short curve of golden sand held between two rocky headlands. The headlands shelter the bay, so the water is usually calmer here than on the long open beaches east of Tangalle. A handful of small restaurants sit under the palms and serve rice and curry, grilled seafood and cold drinks, and most will lend you a sunbed if you eat with them.",
      },
      {
        heading: "Swimming and the best time to go",
        body: "The sea is at its calmest from about November to April. From May to September the south coast gets bigger swells and stronger currents, and swimming can be unsafe on some days. There are no lifeguards, so look at the water before you go in and ask the restaurant staff if you are unsure. Mornings are quiet, and late afternoon brings soft light and a good sunset.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "The beach is 1.1 km from the villa by road. That is about 3 minutes by tuk-tuk or scooter, or roughly a 15-minute walk. Ask us on WhatsApp if you would like help arranging a tuk-tuk.",
      },
    ],
    tips: [
      "Bring cash; most beach restaurants do not take cards.",
      "Wear reef-safe sunscreen and bring a hat, as shade is limited at midday.",
      "Silent Beach, a quieter cove, is a short tuk-tuk ride further along the coast.",
    ],
    faq: [
      {
        q: "How far is Goyambokka Beach from Lake View Villa Tangalle?",
        a: "Goyambokka Beach is 1.1 km from Lake View Villa Tangalle by road, about 3 minutes by tuk-tuk or a 15-minute walk.",
      },
      {
        q: "Is Goyambokka Beach safe for swimming?",
        a: "Goyambokka is a sheltered cove and is usually calm from about November to April. From May to September swells and currents can make swimming unsafe on some days, and there are no lifeguards.",
      },
    ],
  },
  {
    slug: "rekawa-turtle-watching",
    place: "Rekawa Turtle Beach",
    title: "Rekawa Turtle Watching near Tangalle: A Visitor's Guide",
    description:
      "Watch sea turtles nest at Rekawa Beach, 13.6 km from Lake View Villa Tangalle. Best season, what a night visit is like and the rules that protect the turtles.",
    image: "/images/optimized/rekawa.webp",
    imageAlt: "Sea turtle on Rekawa Beach near Tangalle",
    distanceKm: 13.6,
    drive: "about 25 minutes by road",
    intro:
      "Rekawa Beach is one of Sri Lanka's most important sea turtle nesting beaches. It is 13.6 km east of Lake View Villa Tangalle, about 25 minutes by road, and visits happen after dark.",
    sections: [
      {
        heading: "What you will see",
        body: "Female turtles come ashore at night to dig a nest and lay their eggs. Green turtles are the most common visitors at Rekawa; five species nest in Sri Lanka in all. A community-run turtle watch guides small groups along the beach, and spotters radio in when a turtle has started laying, which is the only stage at which people may come close. Turtles are wild animals, so a sighting is likely in season but never guaranteed.",
      },
      {
        heading: "Best time to go",
        body: "Turtles nest at Rekawa all year. Numbers are usually highest from about April to July. Visits start in the evening, typically from around 8 pm, and you may wait an hour or more on the beach before a turtle arrives. Nights around the full moon are brighter, which makes the walk easier.",
      },
      {
        heading: "Rules that protect the turtles",
        body: "White light disorients nesting turtles and hatchlings. Do not use phone torches or camera flash, stay behind the guide, keep your voice low and never touch a turtle or its eggs. The guides carry red lights that the turtles tolerate. The entrance fee supports the watch and the local community.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "Rekawa Turtle Watch is 13.6 km from the villa, about 25 minutes by road. Because the visit runs late, arrange a tuk-tuk or driver who will wait and bring you back. Ask us on WhatsApp and we can help you arrange it.",
      },
    ],
    tips: [
      "Wear dark clothes and closed shoes for walking on sand in the dark.",
      "Bring water and insect repellent.",
      "Leave flash photography behind; the guides will tell you when photos are allowed.",
    ],
    faq: [
      {
        q: "How far is Rekawa Turtle Beach from Lake View Villa Tangalle?",
        a: "Rekawa Turtle Watch is 13.6 km from Lake View Villa Tangalle, about 25 minutes by road.",
      },
      {
        q: "When is the best time to see turtles at Rekawa?",
        a: "Turtles nest at Rekawa all year, with the highest numbers usually from about April to July. Visits take place after dark, typically from around 8 pm.",
      },
    ],
  },
  {
    slug: "hummanaya-blowhole",
    place: "Hummanaya Blowhole",
    title: "Hummanaya Blowhole, Kudawella: A Visitor's Guide",
    description:
      "Hummanaya is Sri Lanka's only known blowhole, 9.4 km from Lake View Villa Tangalle. When it is most powerful, the walk up and how to get there.",
    image: "/images/optimized/blowhole.webp",
    imageAlt: "Sea water spouting from Hummanaya Blowhole at Kudawella",
    distanceKm: 9.4,
    drive: "about 18 minutes by road",
    intro:
      "Hummanaya Blowhole at Kudawella is the only known blowhole in Sri Lanka and is often described as the second largest in the world. It is 9.4 km west of Lake View Villa Tangalle, about 18 minutes by road.",
    sections: [
      {
        heading: "How the blowhole works",
        body: "Waves push sea water into a narrow crack in the cliff. The pressure forces it up through a natural chimney in the rock, and it bursts out as a tall jet of spray. The name comes from the deep \"hoo\" sound the rock makes just before each spout. In rough seas the jet can reach around 25 metres.",
      },
      {
        heading: "Best time to go",
        body: "The blowhole depends on the swell. It is most powerful during the south-west monsoon, from about May to September, when the sea is rough. In the calm months from December to March the spouts are smaller and less frequent, and on a flat day you may see very little. Whatever the season, give it time: the big spouts come in sets every few minutes.",
      },
      {
        heading: "The walk up",
        body: "From the car park a path lined with stalls selling fried fish, fruit and drinks leads to a flight of steps up the headland. The walk takes about 10 minutes. There is a ticket booth at the bottom and a fenced viewing platform at the top. The rocks are wet and slippery, so stay inside the fence.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "Hummanaya is 9.4 km from the villa, about 18 minutes by tuk-tuk or car along the coast road towards Dikwella. It combines well with Hiriketiya Beach, which is a few kilometres further on. Ask us on WhatsApp if you would like help arranging transport.",
      },
    ],
    tips: [
      "Go in the morning for softer light and fewer visitors.",
      "Wear shoes with grip; the steps and platform get wet.",
      "Keep cameras and phones covered: the spray travels further than you expect.",
    ],
    faq: [
      {
        q: "How far is Hummanaya Blowhole from Lake View Villa Tangalle?",
        a: "Hummanaya Blowhole is 9.4 km from Lake View Villa Tangalle, about 18 minutes by road.",
      },
      {
        q: "When is Hummanaya Blowhole most impressive?",
        a: "Hummanaya is most powerful during the south-west monsoon, from about May to September, when rough seas can send the jet around 25 metres high. In calm months the spouts are much smaller.",
      },
    ],
  },
  {
    slug: "mulkirigala-rock-temple",
    place: "Mulkirigala Rock Temple",
    title: "Mulkirigala Rock Temple near Tangalle: A Visitor's Guide",
    description:
      "Mulkirigala is an ancient Buddhist cave temple on a 205 m rock, 18.2 km from Lake View Villa Tangalle. The climb, what to wear and when to go.",
    image: "/images/optimized/mulkirigala.webp",
    imageAlt: "Mulkirigala Rock Temple rising above the forest near Tangalle",
    distanceKm: 18.2,
    drive: "about 31 minutes by road",
    intro:
      "Mulkirigala Raja Maha Viharaya is an ancient Buddhist temple built into a rock about 205 metres high. It is 18.2 km inland from Lake View Villa Tangalle, about 31 minutes by road.",
    sections: [
      {
        heading: "What you will see",
        body: "The temple is spread over several terraces cut into the rock. Each terrace has cave shrines with reclining Buddha statues and walls covered in painted murals. Tradition dates the site back more than 2,000 years. At the top there is a small white dagoba and a wide view over the forest and coconut groves towards the coast.",
      },
      {
        heading: "The climb",
        body: "There are a little over 500 stone steps from the entrance to the summit. Some are steep and uneven. Most visitors take 20 to 30 minutes to climb, stopping at each terrace on the way, and about an hour and a half for the whole visit.",
      },
      {
        heading: "What to wear",
        body: "Mulkirigala is a working temple. Cover your shoulders and knees, and take off shoes and hats before entering the shrines. The rock gets hot underfoot by late morning, so bring socks. Do not pose for photos with your back to a Buddha statue.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "Mulkirigala is 18.2 km from the villa, about 31 minutes by tuk-tuk or car on the road north through Beliatta. Leave early: the climb is far more comfortable before 9 am. Ask us on WhatsApp if you would like help arranging a driver.",
      },
    ],
    tips: [
      "Start early to avoid the heat and the tour groups.",
      "Bring water; there is little shade on the upper steps.",
      "Carry small notes for the entrance ticket and a donation.",
    ],
    faq: [
      {
        q: "How far is Mulkirigala Rock Temple from Lake View Villa Tangalle?",
        a: "Mulkirigala Rock Temple is 18.2 km from Lake View Villa Tangalle, about 31 minutes by road.",
      },
      {
        q: "How many steps are there at Mulkirigala?",
        a: "There are a little over 500 stone steps to the top of Mulkirigala. Most visitors take 20 to 30 minutes to climb, stopping at the cave shrines on each terrace.",
      },
    ],
  },
  {
    slug: "hiriketiya-beach",
    place: "Hiriketiya Beach",
    title: "Hiriketiya Beach near Tangalle: A Visitor's Guide",
    description:
      "Hiriketiya is a horseshoe-shaped surf bay 12.9 km from Lake View Villa Tangalle. Surfing for beginners and experienced riders, the best season and how to get there.",
    image: "/images/optimized/hiriketiya.webp",
    imageAlt: "Horseshoe-shaped Hiriketiya Bay near Dikwella",
    distanceKm: 12.9,
    drive: "about 21 minutes by road",
    intro:
      "Hiriketiya is a small horseshoe-shaped bay near Dikwella and one of the most popular surf spots on Sri Lanka's south coast. It is 12.9 km west of Lake View Villa Tangalle, about 21 minutes by road.",
    sections: [
      {
        heading: "What Hiriketiya is like",
        body: "The bay is enclosed by jungle-covered headlands, which keeps the water calmer than on the open coast. Cafés, juice bars and surf shops line the sand, and there are yoga classes most days. It is livelier than the beaches around Tangalle, so it makes a good contrast to a quiet stay on the lagoon.",
      },
      {
        heading: "Surfing",
        body: "Hiriketiya has two waves in one bay. A gentle beach break in the middle suits beginners, and a longer point break on the left side suits more experienced surfers. Boards can be rented on the beach and several surf schools offer lessons. The main south-coast surf season runs from about November to April.",
      },
      {
        heading: "Swimming",
        body: "The middle of the bay is usually fine for swimming when the swell is small. Stay clear of the surfers and the rocks at either end, and watch for the current that runs out along the left side.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "Hiriketiya is 12.9 km from the villa, about 21 minutes by tuk-tuk or car along the coast road. Hummanaya Blowhole is on the way, so the two fit into one half-day trip. Ask us on WhatsApp if you would like help arranging transport.",
      },
    ],
    tips: [
      "Arrive before 9 am for a quieter line-up and easier parking.",
      "Bring cash for board hire, though many cafés take cards.",
      "Stay for sunset: the light over the bay is at its best in the last hour.",
    ],
    faq: [
      {
        q: "How far is Hiriketiya Beach from Lake View Villa Tangalle?",
        a: "Hiriketiya Beach is 12.9 km from Lake View Villa Tangalle, about 21 minutes by road.",
      },
      {
        q: "Is Hiriketiya good for beginner surfers?",
        a: "Yes. Hiriketiya has a gentle beach break in the middle of the bay that suits beginners, with board hire and surf schools on the sand. The main season runs from about November to April.",
      },
    ],
  },
  {
    slug: "yala-safari-day-trip",
    place: "Yala National Park",
    title: "Yala Safari Day Trip from Tangalle: A Visitor's Guide",
    description:
      "Yala National Park is 92 km from Lake View Villa Tangalle, about 2 hours by road. How to plan a leopard safari as a day trip, when to leave and when the park closes.",
    image: "/images/optimized/yala.webp",
    imageAlt: "Leopard in Yala National Park, Sri Lanka",
    distanceKm: 92.1,
    drive: "about 2 hours by road",
    intro:
      "Yala is Sri Lanka's most visited national park and is known for its leopards. The main Palatupana entrance is 92 km east of Lake View Villa Tangalle, about 2 hours by road, which makes it a long but very doable day trip.",
    sections: [
      {
        heading: "What you can see",
        body: "Yala has one of the highest densities of leopards in the world, though seeing one still takes luck and patience. Elephants, crocodiles, water buffalo, spotted deer, wild boar and peacocks are common, sloth bears are seen occasionally, and the lagoons hold a huge variety of birds.",
      },
      {
        heading: "How a day trip works",
        body: "Safaris run by jeep, in the morning or the afternoon. Animals are most active just after the gates open at dawn, so a morning safari means leaving the villa at about 4 am. An afternoon safari is easier on your sleep: leave around 11:30 am and be back by about 9 pm. A half-day safari lasts three to four hours inside the park. Jeeps and park tickets are booked at or near the entrance, or through a driver in advance.",
      },
      {
        heading: "When to go",
        body: "The dry months from about February to July are best, because animals gather at the remaining water holes. The park's main block usually closes for several weeks around September and October. Check that it is open before you plan your trip.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "The Palatupana entrance is 92 km from the villa, about 2 hours by car along the south coast road through Hambantota and Tissamaharama. Ask us on WhatsApp and we can help you arrange a driver and a jeep for the day.",
      },
    ],
    tips: [
      "Bring a warm layer for the early start; open jeeps are cold before sunrise.",
      "Pack water, snacks, a hat and binoculars.",
      "Wear muted colours and keep quiet near animals.",
    ],
    faq: [
      {
        q: "How far is Yala National Park from Lake View Villa Tangalle?",
        a: "Yala National Park's main Palatupana entrance is 92 km from Lake View Villa Tangalle, about 2 hours by road.",
      },
      {
        q: "Can you visit Yala as a day trip from Tangalle?",
        a: "Yes. Yala is about 2 hours from Tangalle by road. For a morning safari leave at about 4 am; for an afternoon safari leave around 11:30 am. A half-day safari lasts three to four hours.",
      },
    ],
  },
];
