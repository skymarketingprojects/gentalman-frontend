import { ArrowUpRight, EnvelopeSimple, Phone } from "@phosphor-icons/react";
import { BRAND_INFO, LOCATIONS, getLocationBySlug } from "../data/locations";

interface FooterProps {
  onSelectLocation: (slug: string) => void;
  onNavigateHome: () => void;
  onNavigateContact: () => void;
}

export function Footer({
  onSelectLocation,
  onNavigateHome,
  onNavigateContact,
}: FooterProps) {
  const sector83 = getLocationBySlug("sector-83") ?? LOCATIONS[0];
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-block font-[var(--font-display)] text-xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              {BRAND_INFO.name}
            </a>
            <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Authorized Dealer of Raymond and Siyaram Brands. Bespoke
              tailoring, imported suiting-shirting, and personal fittings across
              Gurugram.
            </p>
            <p className="mt-4 font-mono text-xs text-[var(--text-secondary)]">
              {BRAND_INFO.hoursSummary}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
              Gurugram Boutiques
            </h2>
            <ul className="mt-4 space-y-2.5">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <a
                    href={`/locations/${loc.slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectLocation(loc.slug);
                    }}
                    className="group inline-flex items-baseline gap-2 text-sm text-[var(--text-primary)] transition-colors hover:text-[var(--accent-crimson)]"
                  >
                    <span className="font-medium">{loc.shortName}</span>
                    <span className="text-xs text-[var(--text-secondary)] group-hover:text-[var(--accent-crimson)]">
                      {loc.mall}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
              Direct Desk
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/contact/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateContact();
                  }}
                  className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)] hover:text-[var(--accent-crimson)]"
                >
                  <span>Contact Sector 83 Desk</span>
                </a>
              </li>
              <li>
                <a
                  href={sector83.phoneHref}
                  className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent-crimson)]"
                >
                  <Phone size={15} weight="regular" aria-hidden="true" />
                  <span className="font-mono text-xs">{sector83.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <EnvelopeSimple size={15} weight="regular" aria-hidden="true" />
                  <span className="break-all">{BRAND_INFO.email}</span>
                </a>
              </li>
              <li className="flex flex-wrap gap-4 pt-2">
                <a
                  href={BRAND_INFO.socials.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_INFO.socials.facebook}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <span>Facebook</span>
                  <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {BRAND_INFO.name}. Crafted with precision. Tailored for
            perfection.
          </p>
          <p className="font-mono">Gurugram, Haryana</p>
        </div>
      </div>
    </footer>
  );
}
