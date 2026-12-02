import { ListingLinkPage, listingLinkMetadata } from "@/components/listing-link";

export const metadata = listingLinkMetadata("booking");

export default function Page() {
  return <ListingLinkPage slug="booking" />;
}
