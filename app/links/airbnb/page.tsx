import { ListingLinkPage, listingLinkMetadata } from "@/components/listing-link";

export const metadata = listingLinkMetadata("airbnb");

export default function Page() {
  return <ListingLinkPage slug="airbnb" />;
}
