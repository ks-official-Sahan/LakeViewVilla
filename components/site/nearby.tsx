import Link from "next/link";
import { GUIDES } from "@/data/guides";

// Places by road distance from the villa, nearest first, like a harbour board.
export function Nearby({ limit }: { limit?: number }) {
  const list = [...GUIDES].sort((a, b) => a.distanceKm - b.distanceKm).slice(0, limit);
  return (
    <ul className="rows">
      {list.map((g) => (
        <li key={g.slug}>
          <Link
            href={`/guides/${g.slug}`}
            className="group grid grid-cols-[5.5rem_1fr] items-baseline gap-x-4 py-4 sm:grid-cols-[7rem_1fr_auto]"
          >
            <span className="numeral text-3xl leading-none text-numeral">
              {g.distanceKm}
              <span className="ml-1 text-base">km</span>
            </span>{" "}
            <span className="text-lg font-semibold">
              <span className="link link-hover">{g.place}</span>
            </span>{" "}
            <span className="soft col-start-2 text-sm sm:col-start-3">{g.drive}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
