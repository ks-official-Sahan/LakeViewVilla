# 1. Move the site to lakeviewtangalle.com without redirects from the legacy domain

Date: 2026-12-02

## Context

The site was published at `lakeviewvillatangalle.com`. That registration lapsed in late 2026 and could not be renewed at the time. The code still redirected every request on `lakeviewtangalle.com` to the lapsed domain, so the site was unreachable.

## Decision

- `https://lakeviewtangalle.com` (apex, no `www`) is the primary domain. It is defined once, as `SITE_URL` in `data/site.ts`, and can be overridden with `NEXT_PUBLIC_SITE_URL`.
- Host redirects (`www` to apex) live in Vercel's domain settings only. The code holds none, so the two can never disagree and loop.
- There are no redirects from the legacy domain, because we do not control it. Search engines are told about the new address as a fresh site: a new Search Console property, a new sitemap, and updated website links on every listing.
- The business name stays "Lake View Villa Tangalle". Only the address changed.
- Enquiry email goes to the property's Gmail address, since the `info@` mailbox on the legacy domain died with it.
- The `dev.` and `developer.` subdomains of the legacy domain are gone; links point to `/developer` on the primary domain.
- Third-party listing ratings are shown as visible text with links to their source, not as `aggregateRating` schema. Google only accepts that markup for reviews a site collects itself.

## Consequences

- Search rankings and inbound links earned by the legacy domain do not transfer. Links to it are dead until they are updated at the source.
- If the legacy domain is recovered, add path-for-path 301 redirects to the primary domain in Vercel and file a change of address in Search Console.
- If it is not recovered, someone else may register it. Nothing on the site should point to it.
