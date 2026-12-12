import type { Metadata } from "next";

// The CV page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "CV – Sahan Sachintha",
  description:
    "CV of Sahan Sachintha, full-stack software engineer at Datalake Creative: Next.js, React, React Native, TypeScript and Node.js. Experience, projects, skills and contact.",
  alternates: { canonical: "/developer/cv" },
  robots: { index: true, follow: true },
};

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return children;
}
