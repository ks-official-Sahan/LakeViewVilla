import type { Metadata } from "next";
import Link from "next/link";
import SeoJsonLd from "@/components/SeoJsonLd";
import { SITE_URL } from "@/data/site";
import { PROPERTY } from "@/data/content";
import { GUIDES } from "@/data/guides";
import { serializeJsonLd } from "@/lib/utils";
import { Photo } from "@/components/site/photo";

const TITLE = "Villas in Tangalle: Beach, Lagoon or Rekawa?";
const DESCRIPTION =
  "Where to stay in Tangalle: the town beach, the sheltered coves, Marakolliya and Rekawa, or the lagoon. What each area is like and which kind of villa suits it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/villas-in-tangalle" },
  openGraph: { type: "article", title: TITLE, description: DESCRIPTION, url: "/villas-in-tangalle", images: ["/og"] },
};

const km = (slug: string) => GUIDES.find((g) => g.slug === slug)!.distanceKm;
const guests = PROPERTY.occupancy.max_guests;
const beach = PROPERTY.location.nearest_beach_m;

// Distances are from our gate (data/guides.ts). The rest is what the family tells guests who ask where to stay.
const AREAS = [
  {
    name: "Tangalle town and Medaketiya Beach",
    body: "Medaketiya is the long, open beach that runs east from the fishing harbour. Guesthouses, cabanas and small restaurants line the road behind the sand, and the town, the bus stand and the market are a short walk away. The sea is open here and is often too rough for swimming. Stay here if you want to walk to everything and are happy to travel to a calmer bay to swim.",
  },
  {
    name: "The coves west of town: Goyambokka and Silent Beach",
    body: "West of the town the coast breaks into small bays held between rocky headlands. The headlands shelter the water, so these are the calmest places to swim in Tangalle. Resort hotels and several of the larger staffed villas sit on or near these coves and further west towards Mawella. Stay here if swimming from the door matters most and the budget is larger.",
    link: ["/guides/goyambokka-beach", "Goyambokka Beach guide"],
  },
  {
    name: "Marakolliya and Rekawa",
    body: `East of Medaketiya the beach grows wide and empty, with mangrove lagoon behind it. Rekawa, ${km("rekawa-turtle-watching")} km from our gate, is where sea turtles come ashore to nest. Places to stay are few and far apart, and the town is a tuk-tuk ride away. The sea is open and can be rough. Stay here for quiet, turtles and long walks on the sand.`,
    link: ["/guides/rekawa-turtle-watching", "Rekawa turtle watching guide"],
  },
  {
    name: "The lagoon side: Kadurupokuna",
    body: `Behind the coast, a quiet lagoon lies among palms and village lanes. Villas here face still water and birds instead of surf, and nights are quiet. You do not step from the garden onto sand: from Lake View Villa Tangalle the sea is ${beach} m away and Goyambokka Beach is ${km("goyambokka-beach")} km by road. Stay here for calm, shade, and a family home instead of a resort.`,
    link: ["/stays", "Lake View Villa Tangalle"],
  },
] as const;

const FAQ = [
  {
    q: "Which area of Tangalle is best to stay in?",
    a: "It depends on what you want. The coves west of town, such as Goyambokka, have the calmest swimming. Medaketiya is closest to the town and its restaurants. Marakolliya and Rekawa are the quietest beaches. The lagoon side is calm and shaded, a short ride from the beaches.",
  },
  {
    q: "What kinds of villas are there in Tangalle?",
    a: "Three kinds. Large staffed beachfront villas, usually with a pool, for groups. Small private villas and cabanas near the beaches. Family-hosted villas, where the owners live on the property and cook on request.",
  },
  {
    q: "Is there a small villa in Tangalle for a family of four?",
    a: `Yes. Lake View Villa Tangalle sleeps ${guests} in two air-conditioned king bedrooms, each with its own bathroom, with a kitchen and a balcony over the lagoon. One booking takes the whole upper floor.`,
  },
];

export default function Page() {
  const url = `${SITE_URL}/villas-in-tangalle`;
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Villas in Tangalle", url },
        ]}
        faq={FAQ}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITLE,
            description: DESCRIPTION,
            mainEntityOfPage: url,
            about: { "@type": "City", name: "Tangalle" },
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          }),
        }}
      />
      <article>
        <header className="wrap planks pt-10 pb-16">
          <div className="col-span-12 lg:col-span-8">
            <h1 className="text-[clamp(1.6rem,3.4vw,3rem)]">Villas in Tangalle: where to stay</h1>
            <p className="lede soft mt-8">
              Tangalle has four areas to stay in: the town beach, the sheltered coves to the west, the
              empty beaches to the east, and the lagoon behind the coast. Each suits a different kind
              of villa and a different kind of trip. This is how the family who run Lake View Villa
              Tangalle explain it to guests.
            </p>
          </div>
          <Photo
            name="drone_view_villa"
            alt="Lake View Villa Tangalle and the lagoon from above"
            sizes="100vw"
            priority
            className="col-span-12 aspect-[16/9] lg:aspect-[21/9]"
          />
        </header>

        <div className="band sec">
          <div className="wrap planks">
            <div className="prose-villa col-span-12 lg:col-span-7">
              {AREAS.map((a) => (
                <section key={a.name} className="mb-12">
                  <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">{a.name}</h2>
                  <p className="mt-4">{a.body}</p>
                  {"link" in a && (
                    <p className="mt-3">
                      <Link className="link" href={a.link[0]}>{a.link[1]}</Link>
                    </p>
                  )}
                </section>
              ))}
              <section className="mb-12">
                <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">How to choose a villa in Tangalle</h2>
                <p className="mt-4">
                  Start with the group. Eight or more people need one of the large staffed villas on
                  the beach, and those are booked through villa agencies. Two to four people have more
                  choice: a cabana by the sand, a small private villa, or a family-hosted villa such as
                  ours, which sleeps {guests}.
                </p>
                <p className="mt-4">
                  Then decide what the days are for. To swim every day, stay near the western coves. For
                  turtles and empty sand, stay east. For quiet, a kitchen and home cooking, with the
                  beaches a short tuk-tuk ride away, stay by the lagoon. From May to September the open
                  beaches are rough, so a sheltered cove or the lagoon suits those months better.
                </p>
              </section>
              <section>
                <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">Common questions</h2>
                <dl className="mt-4 space-y-6">
                  {FAQ.map((f) => (
                    <div key={f.q}>
                      <dt className="font-bold">{f.q}</dt>
                      <dd className="mt-1">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
            <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-24">
                <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">Lake View Villa Tangalle</h2>
                <ul className="rows mt-4">
                  <li className="py-3">Two king bedrooms, two bathrooms, sleeps {guests}</li>
                  <li className="py-3">Kitchen and a balcony over the lagoon</li>
                  <li className="py-3">{beach} m from the sea</li>
                  <li className="py-3">The family live downstairs and cook on request</li>
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/#dates" className="btn btn-book">Check dates</Link>
                  <Link href="/stays" className="btn">See the rooms</Link>
                  <Link href="/guides" className="btn">Things to do</Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
