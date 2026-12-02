import type { Metadata } from "next";

// The CV page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "CV – Sahan Sachintha",
  alternates: { canonical: "/developer/cv" },
  robots: { index: false, follow: true },
};

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return children;
}
