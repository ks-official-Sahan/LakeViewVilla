// Guides to places near the villa. Distances and drive times are by road
// from the villa's map pin, read from Google Maps in December 2026.
// A new guide also needs a three-line app/guides/<slug>/page.tsx.
// When the guides were first published and last checked. Bump GUIDES_UPDATED when a guide changes.
export const GUIDES_PUBLISHED = "2026-12-02";
export const GUIDES_UPDATED = "2026-12-19";

export type Guide = {
  slug: string;
  place: string;
  title: string;
  description: string;
  // Optional: a guide without our own photo of the place shows none.
  image?: string;
  imageAlt?: string;
  // What to search Google Maps for, where the place name alone finds the wrong pin.
  // Empty: Google Maps does not know the place, so the page shows no map.
  mapQuery?: string;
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
    title: "Goyambokka Beach, Tangalle: Swimming and How to Get There",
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
    mapQuery: "Turtle Watch Rekawa, Sri Lanka",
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
        heading: "What you will see at Rekawa",
        body: "Female turtles come ashore at night to dig a nest and lay their eggs. Green turtles are the most common visitors at Rekawa; five species nest in Sri Lanka in all. A community-run turtle watch guides small groups along the beach, and spotters radio in when a turtle has started laying, which is the only stage at which people may come close. Turtles are wild animals, so a sighting is likely in season but never guaranteed.",
      },
      {
        heading: "Best time to go to Rekawa",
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
        heading: "Best time to visit Hummanaya Blowhole",
        body: "The blowhole depends on the swell. It is most powerful during the south-west monsoon, from about May to September, when the sea is rough. In the calm months from December to March the spouts are smaller and less frequent, and on a flat day you may see very little. Whatever the season, give it time: the big spouts come in sets every few minutes.",
      },
      {
        heading: "The walk up to Hummanaya Blowhole",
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
        heading: "What you will see at Mulkirigala",
        body: "The temple is spread over several terraces cut into the rock. Each terrace has cave shrines with reclining Buddha statues and walls covered in painted murals. Tradition dates the site back more than 2,000 years. At the top there is a small white dagoba and a wide view over the forest and coconut groves towards the coast.",
      },
      {
        heading: "Climbing Mulkirigala Rock Temple",
        body: "There are a little over 500 stone steps from the entrance to the summit. Some are steep and uneven. Most visitors take 20 to 30 minutes to climb, stopping at each terrace on the way, and about an hour and a half for the whole visit.",
      },
      {
        heading: "What to wear at Mulkirigala",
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
      "Hiriketiya is a horseshoe-shaped surf bay 12.9 km from Lake View Villa Tangalle. Surf for beginners and experts, the best season and how to get there.",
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
        heading: "Surfing at Hiriketiya",
        body: "Hiriketiya has two waves in one bay. A gentle beach break in the middle suits beginners, and a longer point break on the left side suits more experienced surfers. Boards can be rented on the beach and several surf schools offer lessons. The main south-coast surf season runs from about November to April.",
      },
      {
        heading: "Swimming at Hiriketiya",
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
      {
        q: "Tangalle or Hiriketiya: which is better to stay in?",
        a: "Hiriketiya is one small, lively surf bay with cafés, surf schools and yoga. Tangalle is quieter and more spread out, with long beaches, sheltered coves, a lagoon and turtle nesting at Rekawa. Stay at Hiriketiya to surf every day; stay in Tangalle for quiet, and visit Hiriketiya for a day: it is 12.9 km away.",
      },
    ],
  },
  {
    slug: "yala-safari-day-trip",
    place: "Yala National Park",
    title: "Tangalle to Yala: 92 km Distance and Safari Day Trip Guide",
    description:
      "Yala National Park is 92 km from Lake View Villa Tangalle, about 2 hours by road. How to plan a safari day trip, when to leave and when the park closes.",
    image: "/images/optimized/yala.webp",
    imageAlt: "Leopard in Yala National Park, Sri Lanka",
    distanceKm: 92.1,
    drive: "about 2 hours by road",
    intro:
      "Yala is Sri Lanka's most visited national park and is known for its leopards. The main Palatupana entrance is 92 km east of Lake View Villa Tangalle, about 2 hours by road, which makes it a long but very doable day trip.",
    sections: [
      {
        heading: "Tangalle to Yala National Park",
        body: "Yala's main entrance at Palatupana is 92 km east of Tangalle, about 2 hours by car along the coast road through Hambantota and Tissamaharama. The easiest way is a car and driver for the day. For a morning safari, leave at about 4 am. For an afternoon safari, leave around 11:30 am and expect to be back by about 9 pm. The park's main block usually closes for several weeks around September and October, so check it is open first.",
      },
      {
        heading: "What you can see in Yala National Park",
        body: "Yala has one of the highest densities of leopards in the world, though seeing one still takes luck and patience. Elephants, crocodiles, water buffalo, spotted deer, wild boar and peacocks are common, sloth bears are seen occasionally, and the lagoons hold a huge variety of birds.",
      },
      {
        heading: "How a Yala day trip works",
        body: "Safaris run by jeep, in the morning or the afternoon. Animals are most active just after the gates open at dawn, so a morning safari means leaving the villa at about 4 am. An afternoon safari is easier on your sleep: leave around 11:30 am and be back by about 9 pm. A half-day safari lasts three to four hours inside the park. Jeeps and park tickets are booked at or near the entrance, or through a driver in advance.",
      },
      {
        heading: "When to go to Yala",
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
  {
    slug: "tangalle-lagoon-kayaking",
    mapQuery: "Tangalle Lagoon Kayaking, Sri Lanka",
    place: "Tangalle Lagoon",
    title: "Tangalle Lagoon Kayaking: Wildlife, Best Time, How to Go",
    description:
      "Paddle through the mangroves of Tangalle Lagoon, 5 km from Lake View Villa Tangalle. What you will see, the best time of day and how to get there.",
    image: "/images/optimized/kayaking.webp",
    imageAlt: "Kayaking through mangroves on Tangalle Lagoon",
    distanceKm: 5,
    drive: "about 12 minutes by road",
    intro:
      "Tangalle Lagoon is a calm, mangrove-lined waterway just east of Tangalle town. Kayak tours start from the Medaketiya side, 5 km from Lake View Villa Tangalle, about 12 minutes by road.",
    sections: [
      {
        heading: "What a Tangalle Lagoon kayak tour is like",
        body: "Local guides lead small groups in single or double kayaks through narrow mangrove channels and out onto open water. The lagoon is flat and sheltered, so it suits beginners and children. A typical tour lasts one and a half to two hours.",
      },
      {
        heading: "Wildlife you may see on Tangalle Lagoon",
        body: "The mangroves are home to kingfishers, herons, egrets and cormorants, and water monitor lizards are often seen on the banks. Early and late in the day the birds are most active and the water is at its stillest.",
      },
      {
        heading: "Best time to kayak on Tangalle Lagoon",
        body: "Go at sunrise or in the last two hours before sunset. The light is soft, the heat is gentle and there is more wildlife about. Midday is hot and there is little shade on the open stretches.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "The kayak operators on the Medaketiya side of the lagoon are 5 km from the villa, about 12 minutes by tuk-tuk. Ask us on WhatsApp if you would like help arranging a tour.",
      },
    ],
    tips: [
      "Wear clothes that can get wet and bring a dry bag for your phone.",
      "Use sunscreen and a hat even on an early tour.",
      "Bring insect repellent for the mangrove channels.",
      "Tours run on request: tell us the day before and the family books the kayaks and a guide.",
    ],
    faq: [
      {
        q: "How far is Tangalle Lagoon kayaking from Lake View Villa Tangalle?",
        a: "The kayak operators on Tangalle Lagoon are 5 km from Lake View Villa Tangalle, about 12 minutes by road.",
      },
      {
        q: "Is kayaking on Tangalle Lagoon suitable for beginners?",
        a: "Yes. Tangalle Lagoon is flat and sheltered, tours are guided, and double kayaks are available, so it suits beginners and children. Tours last one and a half to two hours.",
      },
      {
        q: "How much does a kayak tour on Tangalle Lagoon cost?",
        a: "The price changes with the season and the operator, so we do not print one. Send us your date and the number of people on WhatsApp: the family asks for the current price and books the kayaks, with a guide, for the time you want.",
      },
    ],
  },
  {
    slug: "blue-beach-island",
    place: "Blue Beach Island",
    title: "Blue Beach Island, Nilwella: Tides, Swimming, Getting There",
    description:
      "A small island joined to the shore by a sandbar at Nilwella, near Tangalle. Free entry, parking and toilets. When to walk across and where to swim.",
    distanceKm: 11.8,
    drive: "about 21 minutes by road",
    intro:
      "Blue Beach Island is a small rocky island at Nilwella, joined to the mainland by a narrow sandbar with the sea on both sides. It is 11.8 km west of Lake View Villa Tangalle, about 21 minutes by road.",
    sections: [
      {
        heading: "Where is Blue Beach Island?",
        body: "Blue Beach Island is at Nilwella on Sri Lanka's south coast, near Nilwella harbour, between Tangalle and Dikwella. It is on the coast road just before Hiriketiya Beach, 11.8 km west of Lake View Villa Tangalle. Hummanaya Blowhole and Hiriketiya are on the same road, so the three fit into one half-day.",
      },
      {
        heading: "What Blue Beach Island is like",
        body: "A strip of sand runs from the shore out to the island, with waves coming in from both sides. One side is usually calmer and is where people swim and snorkel; the other faces the open swell. You can walk across the sandbar, climb the low rocks on the island and look back along the coast.",
      },
      {
        heading: "Best time to visit Blue Beach Island",
        body: "The sandbar is widest at low tide, so check the tide before you set out. The sea is calmest from about November to April. From May to September the swell is bigger and the crossing can be awash. Early morning is quietest, and the spot is popular for sunset.",
      },
      {
        heading: "Swimming safely at Blue Beach Island",
        body: "The swimming area is small, so stay within it. There are no lifeguards. Swim only on the sheltered side, stay close to the sand and keep clear of the rocks, where the current is stronger. Do not cross the sandbar when waves are breaking over it.",
      },
      {
        heading: "Food, toilets and parking",
        body: "There is no entry fee. There is parking and there are toilets. You can buy juices and other drinks, and some food.",
      },
      {
        heading: "Camping at Blue Beach Island",
        body: "You can camp here if you want to stay longer than a day trip.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "Blue Beach Island is 11.8 km from the villa, about 21 minutes by tuk-tuk or car along the coast road, just before Hiriketiya. The last stretch is a narrow lane through the village, followed by a short walk to the beach. Ask us on WhatsApp if you would like help arranging transport.",
      },
    ],
    tips: [
      "Check the tide times and aim to arrive around low tide.",
      "Bring water shoes; there are rocks and coral fragments in the shallows.",
      "Combine it with Hiriketiya Beach and Hummanaya Blowhole, which are both close by.",
    ],
    faq: [
      {
        q: "How far is Blue Beach Island from Lake View Villa Tangalle?",
        a: "Blue Beach Island at Nilwella is 11.8 km from Lake View Villa Tangalle, about 21 minutes by road.",
      },
      {
        q: "When is the best time to visit Blue Beach Island?",
        a: "Visit Blue Beach Island around low tide, when the sandbar is widest, and between about November and April, when the sea is calmest.",
      },
      {
        q: "Is there an entry fee for Blue Beach Island?",
        a: "No. Entry is free, and there is parking and toilets.",
      },
      {
        q: "Can you walk to Blue Beach Island?",
        a: "Yes, across the sandbar around low tide. Don't cross when waves are breaking over it.",
      },
    ],
  },
  {
    slug: "kalametiya-bird-sanctuary",
    mapQuery: "Kalametiya Bird Sanctuary, Hungama, Sri Lanka",
    place: "Kalametiya Bird Sanctuary",
    title: "Kalametiya Bird Sanctuary near Tangalle: A Visitor's Guide",
    description:
      "Kalametiya is a lagoon and mangrove bird sanctuary 24.1 km from Lake View Villa Tangalle. Boat safaris, the best season for birds and how to get there.",
    image: "/images/optimized/kalamatiya.webp",
    imageAlt: "Lagoon and mangroves at Kalametiya Bird Sanctuary",
    distanceKm: 24.1,
    drive: "about 38 minutes by road",
    intro:
      "Kalametiya is one of Sri Lanka's oldest bird sanctuaries: two coastal lagoons ringed by mangroves and scrub. It is 24.1 km east of Lake View Villa Tangalle, about 38 minutes by road.",
    sections: [
      {
        heading: "What you will see at Kalametiya",
        body: "Around 150 species of birds have been recorded at Kalametiya. Herons, egrets, pelicans, storks, kingfishers and purple swamphens are common, and from about November to March migrant waders and ducks arrive from the north. You may also see water monitors, crocodiles and langur monkeys along the banks.",
      },
      {
        heading: "Boat safaris at Kalametiya",
        body: "The sanctuary is explored by small boat, paddled or poled quietly by a local guide so the birds are not disturbed. A trip lasts about one and a half to two hours and usually includes a stop at a rocky outcrop with a view over the lagoon and the sea.",
      },
      {
        heading: "Best time to visit Kalametiya",
        body: "Birds are most active at dawn and in the late afternoon. For the greatest variety come between November and March, when the migrants are present. The resident birds are there all year.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "Kalametiya is 24.1 km from the villa, about 38 minutes by tuk-tuk or car along the coast road towards Hungama. For a dawn trip you will need to leave about an hour before sunrise. Ask us on WhatsApp if you would like help arranging a boat and transport.",
      },
    ],
    tips: [
      "Bring binoculars and a camera with a zoom lens.",
      "Wear muted colours and keep your voice down on the water.",
      "Take a hat, sunscreen and drinking water; the boats have no shade.",
    ],
    faq: [
      {
        q: "How far is Kalametiya Bird Sanctuary from Lake View Villa Tangalle?",
        a: "Kalametiya Bird Sanctuary is 24.1 km from Lake View Villa Tangalle, about 38 minutes by road.",
      },
      {
        q: "When is the best time to visit Kalametiya Bird Sanctuary?",
        a: "Go at dawn or in the late afternoon, when the birds are most active. November to March brings the greatest variety, because migrant birds are present.",
      },
    ],
  },
  {
    slug: "purana-galkanda-viharaya",
    mapQuery: "",
    place: "Purana Galkanda Viharaya",
    title: "Purana Galkanda Viharaya near Tangalle: A Visitor's Guide",
    description:
      "Purana Galkanda Viharaya is a quiet village temple at Vitharandeniya, 11.2 km from Lake View Villa Tangalle. What to expect and how to visit respectfully.",
    distanceKm: 11.2,
    drive: "about 19 minutes by road",
    intro:
      "Purana Galkanda Viharaya is a small Buddhist temple at Vitharandeniya, on the Ranna road inland from Tangalle. It is 11.2 km from Lake View Villa Tangalle, about 19 minutes by road.",
    sections: [
      {
        heading: "What to expect at Purana Galkanda Viharaya",
        body: "This is a village temple, not a tourist site. There is no ticket office and there are no guides, and you are likely to be the only visitors. People who have been describe it as a peaceful place. It is a good stop if you want to see everyday Buddhist life away from the busier temples.",
      },
      {
        heading: "Visiting Purana Galkanda Viharaya respectfully",
        body: "Cover your shoulders and knees, and take off your shoes and hat before entering the shrine area. Keep your voice low, ask before photographing monks, nuns or worshippers, and never pose with your back to a Buddha statue. A small donation in the box is appreciated.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "The temple is 11.2 km from the villa, about 19 minutes by tuk-tuk or car. Mulkirigala Rock Temple is further inland in the same direction, so the two can be visited in one morning. Ask us on WhatsApp if you would like help arranging a driver.",
      },
    ],
    tips: [
      "Go in the morning, when it is cooler and the temple is active.",
      "Bring socks; stone floors get hot in the sun.",
      "Poya (full moon) days are the busiest and most atmospheric time to visit.",
    ],
    faq: [
      {
        q: "How far is Purana Galkanda Viharaya from Lake View Villa Tangalle?",
        a: "Purana Galkanda Viharaya is 11.2 km from Lake View Villa Tangalle, about 19 minutes by road.",
      },
      {
        q: "What should I wear to visit Purana Galkanda Viharaya?",
        a: "Cover your shoulders and knees, and remove your shoes and hat before entering the shrine area, as at any Buddhist temple in Sri Lanka.",
      },
    ],
  },
  {
    slug: "muruthawela-matchbox-bridge",
    place: "Muruthawela Gini Petti Palama",
    title: "Gini Petti Bridge (Matchbox Bridge), Muruthawela: A Guide",
    description:
      "The Matchbox Bridge is an elevated canal by Muruthawela reservoir, 28.3 km from Lake View Villa Tangalle. What it is, where to bathe and how to get there.",
    distanceKm: 28.3,
    drive: "about 42 minutes by road",
    intro:
      "Muruthawela Gini Petti Palama, the \"Matchbox Bridge\", is an elevated concrete canal beside Muruthawela reservoir, set among paddy fields and hills. It is 28.3 km inland from Lake View Villa Tangalle, about 42 minutes by road.",
    sections: [
      {
        heading: "What the Matchbox Bridge is",
        body: "Despite the name, it is not a bridge for people. It is a bridge for water: a raised concrete channel that carries the reservoir's left-bank canal across a dip in the land, above the paddy fields. It sits about 800 metres downstream from the reservoir. The Sinhala name comes from its compact, box-like shape, which looks like a matchbox.",
      },
      {
        heading: "Muruthawela Wewa and its canal",
        body: "Muruthawela Wewa is a large reservoir of roughly 930 acres, ringed by hills. Below it the canal runs through bright green paddy fields and a web of smaller water channels. It is a quiet, rural place, popular with local families and good for photographs.",
      },
      {
        heading: "Bathing at Muruthawela",
        body: "Many visitors come to bathe in the clean, steadily flowing canal water. The preferred bathing spots are near the start of the canal at the reservoir, along the same road, where safe access points have been built. In the rainy season the water level and flow can rise quickly, so take care and stay out if the current is strong.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "The Matchbox Bridge is 28.3 km from the villa, about 42 minutes by car or tuk-tuk on the inland road. The site is open at all hours and there is no entrance fee that we know of. Ask us on WhatsApp if you would like help arranging a driver.",
      },
    ],
    tips: [
      "Bring a towel and a change of clothes if you plan to bathe.",
      "Go on a weekday morning; weekends are busy with local visitors.",
      "Take your rubbish away with you; there are few bins.",
    ],
    faq: [
      {
        q: "How far is Muruthawela Gini Petti Palama from Lake View Villa Tangalle?",
        a: "Muruthawela Gini Petti Palama, the Matchbox Bridge, is 28.3 km from Lake View Villa Tangalle, about 42 minutes by road.",
      },
      {
        q: "What is the Matchbox Bridge at Muruthawela?",
        a: "The Matchbox Bridge is an elevated concrete canal that carries water from Muruthawela reservoir across a dip in the land, above paddy fields. It is named for its box-like shape and is a popular bathing and photo spot.",
      },
    ],
  },
  {
    slug: "udawalawe-safari-day-trip",
    place: "Udawalawe National Park",
    title: "Tangalle to Udawalawe National Park: Safari Day Trip",
    description:
      "Udawalawe National Park is 78 km from Lake View Villa Tangalle, about 1 hour 26 minutes by road. How to plan an elephant safari as a day trip.",
    distanceKm: 78.1,
    drive: "about 1 hour 26 minutes by road",
    intro:
      "Udawalawe National Park is the best place in Sri Lanka to see wild elephants. The park entrance is 78 km north of Lake View Villa Tangalle, about 1 hour 26 minutes by road, which makes it an easier day trip than Yala.",
    sections: [
      {
        heading: "Tangalle to Udawalawe National Park",
        body: "Udawalawe National Park is 78 km north of Tangalle, about 1 hour 26 minutes by car. The usual road goes through Embilipitiya, though your driver may take another route depending on the journey. The easiest way is a car and driver for the day. The driver waits while you are on safari and brings you back. For a morning safari, leave at about 4:30 am. For an afternoon safari, leave around noon. The price depends on the trip, so ask us on WhatsApp for a quote.",
      },
      {
        heading: "What you can see in Udawalawe National Park",
        body: "Udawalawe is open grassland and scrub around a large reservoir, so animals are easy to spot. Herds of wild elephants are seen on almost every safari, at any time of year. Water buffalo, spotted deer, crocodiles, jackals and many birds of prey are also common. Leopards live here but are rarely seen.",
      },
      {
        heading: "How an Udawalawe day trip works",
        body: "Safaris run by jeep in the morning or the afternoon and last three to four hours. For a morning safari, leave the villa at about 4:30 am to reach the gate when it opens at dawn. For an afternoon safari, leave around noon. Jeeps and tickets are arranged at the entrance or through a driver in advance.",
      },
      {
        heading: "Udawalawe or Yala?",
        body: "Choose Udawalawe if elephants are your priority, if you want a shorter drive, or if Yala's main block is closed, as it usually is for several weeks around September and October. Choose Yala if you want a chance of seeing a leopard. Udawalawe stays open all year.",
      },
      {
        heading: "The Elephant Transit Home",
        body: "Next to the park, the Elephant Transit Home cares for orphaned elephant calves before they are released into the wild. Visitors can watch the calves being fed from a viewing platform at set times each day. Check the feeding times before you go and plan your safari around one of them.",
      },
      {
        heading: "Getting there from Lake View Villa Tangalle",
        body: "The park entrance is 78 km from the villa, about 1 hour 26 minutes by car. Ask us on WhatsApp and we can help you arrange a driver and a jeep for the day.",
      },
    ],
    tips: [
      "Bring a warm layer for an early start and a hat for later.",
      "Pack water, snacks and binoculars.",
      "Wear muted colours and stay seated and quiet near elephants.",
    ],
    faq: [
      {
        q: "How far is Udawalawe National Park from Lake View Villa Tangalle?",
        a: "Udawalawe National Park's entrance is 78 km from Lake View Villa Tangalle, about 1 hour 26 minutes by road.",
      },
      {
        q: "Is Udawalawe or Yala better from Tangalle?",
        a: "Udawalawe is closer to Tangalle, about 1 hour 26 minutes against 2 hours, and is the better choice for elephants, which are seen on almost every safari. Yala is better for a chance of seeing a leopard.",
      },
    ],
  },
];
