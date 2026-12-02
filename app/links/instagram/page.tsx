import { ListingLinkPage, listingLinkMetadata } from "@/components/listing-link";

export const metadata = listingLinkMetadata("instagram");

export default function Page() {
  return <ListingLinkPage slug="instagram" />;
}
