import { ListingLinkPage, listingLinkMetadata } from "@/components/listing-link";

export const metadata = listingLinkMetadata("facebook");

export default function Page() {
  return <ListingLinkPage slug="facebook" />;
}
