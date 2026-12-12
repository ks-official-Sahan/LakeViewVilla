import { SITE_URL } from "@/data/site";
import { pageMeta } from "@/lib/metadata";
import SeoJsonLd from "@/components/SeoJsonLd";
import { FAQ_ITEMS } from "@/data/content";
import { enquiryLink } from "@/lib/enquiry";
import { FaqList } from "@/components/site/faq-list";
import { PageHead } from "@/components/site/page-head";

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
      <PageHead
        here="FAQ"
        title="Tangalle questions guests ask"
        aside={
          <a href={ASK} target="_blank" rel="noopener noreferrer" className="btn btn-book">
            Ask a question on WhatsApp
          </a>
        }
      >
        <p className="lede soft">
          Booking, the rooms, getting here and the beaches nearby. Not here? The family answers on
          WhatsApp.
        </p>
      </PageHead>
      <section className="wrap planks pb-[clamp(4rem,9vw,8rem)]">
        <div className="col-span-12 lg:col-span-8">
          <FaqList items={FAQ_ITEMS} />
        </div>
      </section>
    </>
  );
}
