import { SITE_URL } from "@/data/site";
import { pageMeta } from "@/lib/metadata";
import SeoJsonLd from "@/components/SeoJsonLd";
import { FAQ_ITEMS } from "@/data/content";
import { enquiryLink } from "@/lib/enquiry";
import { FaqList } from "@/components/site/faq-list";

const TITLE = "Tangalle Villa FAQ — Bookings & Directions";
const DESCRIPTION =
  "Read our Tangalle villa FAQ. Find direct answers about booking Tangalle stays, Lake View Villa directions, A/C rooms, and local Sri Lankan attractions.";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/faq",
  keywords: [
    "Lake View Villa Tangalle questions",
    "is Tangalle worth visiting",
    "best time to visit Tangalle",
    "how to get to Tangalle from Colombo",
    "is there a train to Tangalle",
  ],
});

const ASK = enquiryLink({ about: "question" });

export default function Page() {
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "FAQ", url: `${SITE_URL}/faq` },
        ]}
        faq={FAQ_ITEMS.map((f) => ({ q: f.question, a: f.answer }))}
      />
      <section className="wrap planks pt-10 pb-[clamp(4rem,9vw,8rem)]">
        <div className="col-span-12 lg:col-span-5">
          <h1 className="settle text-[clamp(1.75rem,4vw,3.5rem)]">Tangalle questions guests ask</h1>
          <p className="lede soft mt-8">Not here? The family answers on WhatsApp.</p>
          <a href={ASK} target="_blank" rel="noopener noreferrer" className="btn btn-book mt-6">
            Ask a question on WhatsApp
          </a>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <FaqList items={FAQ_ITEMS} />
        </div>
      </section>
    </>
  );
}
