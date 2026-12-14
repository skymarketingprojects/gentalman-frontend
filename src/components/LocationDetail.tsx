import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Copy,
  MapPin,
  Phone,
  Scissors,
  SealCheck,
  Star,
  Wheelchair,
  X,
} from "@phosphor-icons/react";
import { LOCATIONS, LocationItem } from "../data/locations";

interface LocationDetailProps {
  location: LocationItem;
  onNavigateHome: () => void;
  onSelectLocation: (slug: string, triggerEl?: HTMLElement | null) => void;
}

export function LocationDetail({
  location,
  onNavigateHome,
  onSelectLocation,
}: LocationDetailProps) {
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const siblingLocations = LOCATIONS.filter((l) => l.slug !== location.slug);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(location.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main id="main-content" className="min-h-[calc(100dvh-68px)]">
      {/* Top Breadcrumb + Hero Split */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-[1400px] px-4 pt-8 pb-14 sm:px-8 md:pt-10 md:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-3 text-xs"
          >
            <ol className="flex flex-wrap items-center gap-2 text-[var(--text-secondary)]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="tactile-press inline-flex items-center gap-2 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 font-medium tracking-wide text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <ArrowLeft size={14} weight="regular" aria-hidden="true" />
                  <span>All Locations</span>
                </a>
              </li>
              <li aria-hidden="true" className="font-mono text-[var(--text-secondary)]">
                /
              </li>
              <li
                aria-current="page"
                className="font-mono font-medium text-[var(--text-primary)]"
              >
                {location.shortName}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-crimson)] uppercase">
                  {location.mall}
                </span>
                {location.gmbVerified && (
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)]">
                    <SealCheck
                      size={14}
                      weight="regular"
                      className="text-[var(--accent-crimson)]"
                      aria-hidden="true"
                    />
                    <span>Google Verified</span>
                  </span>
                )}
              </div>

              <h1
                id="page-heading"
                tabIndex={-1}
                style={{
                  viewTransitionName: "loc-hero-title",
                  width: "fit-content",
                }}
                className="mt-3 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.08] outline-none sm:text-4xl lg:text-5xl"
              >
                Gentlemen Cut &amp; Stitch, {location.shortName}
              </h1>

              <p className="mt-2.5 text-sm font-medium text-[var(--text-secondary)]">
                {location.title}
              </p>

              {location.hindiName && (
                <p
                  lang="hi"
                  className="mt-1 text-xs text-[var(--text-secondary)]"
                >
                  {location.hindiName}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[var(--border-subtle)] py-3.5 text-sm">
                <span className="font-medium text-[var(--text-primary)]">
                  {location.category}
                </span>
                {location.rating !== null && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                    <Star
                      size={15}
                      weight="fill"
                      className="text-[var(--accent-crimson)]"
                      aria-hidden="true"
                    />
                    <span>{location.rating.toFixed(1)} Stars</span>
                  </span>
                )}
                {location.reviewCountNote && (
                  <span className="text-xs text-[var(--text-secondary)]">
                    {location.reviewCountNote}
                  </span>
                )}
                {location.established && (
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {location.established}
                  </span>
                )}
              </div>

              <dl className="mt-6 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    weight="regular"
                    className="mt-0.5 shrink-0 text-[var(--text-primary)]"
                    aria-hidden="true"
                  />
                  <dd className="leading-relaxed text-[var(--text-primary)]">
                    {location.address}
                  </dd>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    size={18}
                    weight="regular"
                    className="mt-0.5 shrink-0 text-[var(--text-primary)]"
                    aria-hidden="true"
                  />
                  <dd>
                    <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {location.hoursToday}
                    </span>
                    <span className="mt-0.5 block text-xs text-[var(--text-secondary)]">
                      {location.hoursNote}
                    </span>
                  </dd>
                </div>
                <div className="flex items-start gap-3">
                  <Phone
                    size={18}
                    weight="regular"
                    className="mt-0.5 shrink-0 text-[var(--text-primary)]"
                    aria-hidden="true"
                  />
                  <dd>
                    <a
                      href={location.phoneHref}
                      className="font-mono text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-crimson)]"
                    >
                      {location.phone}
                    </a>
                    {location.phoneNote && (
                      <span className="mt-0.5 block text-xs text-[var(--text-secondary)]">
                        {location.phoneNote}
                      </span>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="tactile-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[2px] bg-[var(--btn-bg)] px-5 text-xs font-semibold tracking-wide text-[var(--btn-fg)] uppercase transition-colors hover:bg-[var(--btn-hover)]"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                </a>

                <a
                  href={location.phoneHref}
                  className="tactile-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[2px] border border-[var(--border-strong)] bg-transparent px-5 text-xs font-semibold tracking-wide text-[var(--text-primary)] uppercase transition-colors hover:bg-[var(--bg-surface-elevated)]"
                >
                  <Phone size={15} weight="regular" aria-hidden="true" />
                  <span>Call Store</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-live="polite"
                  className="tactile-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-medium tracking-wide text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {copied ? (
                    <>
                      <Check
                        size={15}
                        weight="regular"
                        className="text-[var(--accent-crimson)]"
                        aria-hidden="true"
                      />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} weight="regular" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 lg:self-center">
              <div className="overflow-hidden rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
                <img
                  src={location.image}
                  alt={location.imageAlt}
                  width={location.imageWidth}
                  height={location.imageHeight}
                  fetchPriority="high"
                  style={{ viewTransitionName: "loc-hero-image" }}
                  className={`w-full object-cover object-center ${
                    location.imageWidth > location.imageHeight
                      ? "aspect-[16/9]"
                      : "aspect-[4/5] max-h-[540px]"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Detail Grid */}
      <section
        aria-label="Boutique specifications and store update"
        className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 md:py-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Coordinates, Highlights, Accessibility */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 lg:col-span-5"
          >
            <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <h2 className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                Location Coordinates
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <span className="block text-xs text-[var(--text-secondary)]">
                    District
                  </span>
                  <span className="mt-1 block font-medium text-sm text-[var(--text-primary)]">
                    {location.sector}
                  </span>
                </div>
                <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <span className="block text-xs text-[var(--text-secondary)]">
                    Plus Code
                  </span>
                  <span className="mt-1 block font-mono text-xs text-[var(--text-primary)]">
                    {location.plusCode ?? "Listed via address"}
                  </span>
                </div>
                {location.coordinates && (
                  <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:col-span-2">
                    <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                      <Compass size={14} weight="regular" aria-hidden="true" />
                      <span>GPS Coordinates</span>
                    </span>
                    <span className="mt-1 block font-mono text-xs text-[var(--text-primary)]">
                      {location.coordinates.lat.toFixed(6)},{" "}
                      {location.coordinates.lng.toFixed(6)}
                    </span>
                  </div>
                )}
              </div>

              {location.highlights.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                    Store Highlights
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {location.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {location.accessibility.length > 0 && (
              <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Wheelchair
                    size={20}
                    weight="regular"
                    className="text-[var(--text-primary)]"
                    aria-hidden="true"
                  />
                  <h2 className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    Accessibility
                  </h2>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-3">
                  {location.accessibility.map((feat) => (
                    <div
                      key={feat.label}
                      className="flex items-center justify-between gap-3 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm"
                    >
                      <span className="text-[var(--text-primary)]">
                        {feat.label}
                      </span>
                      {feat.available ? (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                          <Check
                            size={14}
                            weight="bold"
                            className="text-[var(--accent-crimson)]"
                            aria-hidden="true"
                          />
                          <span>Available</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)]">
                          <X size={14} weight="regular" aria-hidden="true" />
                          <span>Not available</span>
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Latest Owner Update + Store Services */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-8 lg:col-span-7"
          >
            <article className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div>
                <span className="font-mono text-xs text-[var(--accent-crimson)] uppercase tracking-wider">
                  {location.ownerUpdate.posted}
                </span>
                <h2 className="mt-3 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {location.ownerUpdate.headline}
                </h2>
                <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  {location.ownerUpdate.body}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {location.ownerUpdate.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {location.ownerUpdate.ctaHref.startsWith("http") && (
                <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                  <a
                    href={location.ownerUpdate.ctaHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="tactile-press inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase hover:text-[var(--accent-crimson)]"
                  >
                    <span>{location.ownerUpdate.ctaLabel}</span>
                    <ArrowUpRight
                      size={14}
                      weight="regular"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              )}
            </article>

            <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Scissors
                  size={20}
                  weight="regular"
                  className="text-[var(--text-primary)]"
                  aria-hidden="true"
                />
                <h2 className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  Craft &amp; Services at {location.shortName}
                </h2>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {location.services.map((service) => (
                  <div
                    key={service}
                    className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-sm font-medium text-[var(--text-primary)]"
                  >
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Gurugram Boutiques Switcher */}
      <section
        aria-labelledby="other-boutiques-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="other-boutiques-heading"
              className="font-[var(--font-display)] text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
            >
              Other Gurugram Boutiques
            </h2>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase hover:text-[var(--text-primary)]"
            >
              All Locations
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {siblingLocations.map((sibling) => (
              <a
                key={sibling.slug}
                href={`/locations/${sibling.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectLocation(sibling.slug, e.currentTarget);
                }}
                className="group flex flex-col justify-between rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <span className="font-mono text-xs text-[var(--text-secondary)] uppercase">
                    {sibling.mall}
                  </span>
                  <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-crimson)]">
                    {sibling.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {sibling.shortAddress}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-primary)] uppercase">
                  <span>View Boutique</span>
                  <ArrowRight size={14} weight="regular" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
