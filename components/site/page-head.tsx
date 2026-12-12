import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Crumb = { href: string; label: string };

// The opening of every page but the home page: where you are, what the page is, then why it matters.
export function PageHead({
  trail = [],
  here,
  title,
  long,
  aside,
  children,
}: {
  trail?: Crumb[];
  here: string;
  title: ReactNode;
  long?: boolean;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className={cn("page-head wrap", long && "page-head-long")}>
      <nav aria-label="Breadcrumb" className="crumbs">
        <ol>
          {[{ href: "/", label: "Home" }, ...trail].map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="link link-hover">
                {c.label}
              </Link>
            </li>
          ))}
          <li aria-current="page">{here}</li>
        </ol>
      </nav>
      <h1 className="settle">{title}</h1>
      {(children || aside) && (
        <div className="planks mt-[clamp(1.5rem,3vw,2.5rem)] items-start">
          {children && <div className="col-span-12 lg:col-span-7">{children}</div>}
          {aside && <div className="col-span-12 lg:col-span-4 lg:col-start-9">{aside}</div>}
        </div>
      )}
    </header>
  );
}
