import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  SealCheck,
  Star,
} from "@phosphor-icons/react";
import { FAQS, LOCATIONS, LocationItem, getLocationBySlug } from "../data/locations";

interface LocationsIndexProps {
  onSelectLocation: (slug: string, triggerEl?: HTMLElement | null) => void;
  transitioningSlug: string | null;
}

type FilterMode = "all" | "gmb" | "parking";

const FILTERS: { id: FilterMode; label: string }[] = [
  { id: "all", label: "All Boutiques" },
  { id: "gmb", label: "GMB Verified" },
  { id: "parking", label: "Wheelchair Parking" },
];

export function LocationsIndex({
  onSelectLocation,
  transitioningSlug,
}: LocationsIndexProps) {
  const [activeFilter, setActiveFilter] = useState<FilterMode>("all");
  const reduceMotion = useReducedMotion();
  const sector83 = getLocationBySlug("sector-83") ?? LOCATIONS[0];

  const filteredLocations = useMemo(() => {
    switch (activeFilter) {
      case "gmb":
        return LOCATIONS.filter((l) => l.gmbVerified);
      case "parking":
        return LOCATIONS.filter((l) => l.hasWheelchairParking);
      default:
        return LOCATIONS;
    }
  }, [activeFilter]);

  const scrollToDirectory = () => {
    const el = document.getElementById("directory");
    el?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <main id="main-content" className="min-h-[calc(100dvh-68px)]">
      {/* Asymmetric Split Hero (fits initial viewport, max 4 text elements) */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 pt-10 pb-14 sm:px-8 md:pt-14 md:pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-crimson)] uppercase">
              The Raymond Shop · Gurugram
            </p>
            <h1
              id="page-heading"
              tabIndex={-1}
              className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.06] outline-none sm:text-5xl"
            >
              Bespoke Tailoring &amp; Raymond Boutiques in Gurugram.
            </h1>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Explore four Gurugram showrooms for custom suits, imported
              fabrics, store hours, and verified directions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToDirectory}
                className="tactile-press inline-flex h-11 items-center gap-2.5 whitespace-nowrap rounded-[2px] bg-[var(--btn-bg)] px-6 text-sm font-semibold tracking-wide text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
              >
                <span>Browse Boutiques</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </button>

              <a
                href={sector83.phoneHref}
                className="tactile-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[2px] border border-[var(--border-strong)] bg-transparent px-5 font-mono text-xs font-semibold tracking-wide text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-elevated)]"
              >
                <Phone size={15} weight="regular" aria-hidden="true" />
                <span>{sector83.phone}</span>
              </a>
            </div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
              <img
                src="/images/web-hero.jpg"
                alt="Bespoke embroidered black bandhgala suit tailored by Gentlemen Cut & Stitch, The Raymond Shop in Gurugram"
                width={1066}
                height={1600}
                fetchPriority="high"
                className="aspect-[4/5] max-h-[540px] w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Directory Section */}
      <section
        id="directory"
        aria-labelledby="directory-heading"
        className="mx-auto max-w-[1400px] scroll-mt-[68px] px-4 py-14 sm:px-8 md:py-20"
      >
        <div className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="directory-heading"
              tabIndex={-1}
              className="font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--text-primary)] outline-none sm:text-3xl"
            >
              All Gurugram Locations
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Open any boutique card to read its dedicated store page with
              verified Google Business Profile details and navigation links.
            </p>
          </div>

          <search aria-label="Filter boutiques">
            <div
              role="group"
              aria-label="Filter boutiques by feature"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`tactile-press rounded-[2px] border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                      isActive
                        ? "border-[var(--btn-bg)] bg-[var(--btn-bg)] text-[var(--btn-fg)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </search>
        </div>

        {filteredLocations.length === 0 ? (
          <div className="mt-10 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center">
            <p className="text-base font-medium text-[var(--text-primary)]">
              No boutiques match the active filter.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-4 inline-flex items-center rounded-[2px] bg-[var(--btn-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-fg)]"
            >
              Show All Boutiques
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {filteredLocations.map((location, index) => {
              const isLead = index === 0 && filteredLocations.length > 1;
              return (
                <LocationCard
                  key={location.slug}
                  location={location}
                  isLead={isLead}
                  isTransitioning={transitioningSlug === location.slug}
                  index={index}
                  onSelect={onSelectLocation}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* Frequently Asked Questions (synced with FAQPage JSON-LD) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 md:py-16">
          <div className="max-w-[54ch]">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-crimson)] uppercase">
              Store Information
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-x-12 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] lg:grid-cols-2 lg:divide-y-0">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="border-b border-[var(--border-subtle)] py-6"
              >
                <dt className="font-[var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}

interface LocationCardProps {
  location: LocationItem;
  isLead: boolean;
  isTransitioning: boolean;
  index: number;
  onSelect: (slug: string, triggerEl?: HTMLElement | null) => void;
}

function LocationCard({
  location,
  isLead,
  isTransitioning,
  index,
  onSelect,
}: LocationCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.06, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group flex flex-col justify-between rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-strong)] ${
        isLead
          ? "lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-stretch"
          : "lg:col-span-4"
      }`}
    >
      <a
        href={`/locations/${location.slug}/`}
        onClick={(e) => {
          e.preventDefault();
          onSelect(location.slug, e.currentTarget);
        }}
        className={`block overflow-hidden bg-[var(--bg-surface-elevated)] ${
          isLead ? "lg:col-span-7" : ""
        }`}
        aria-label={`Open ${location.shortName} boutique page`}
      >
        <img
          src={location.image}
          alt={location.imageAlt}
          width={location.imageWidth}
          height={location.imageHeight}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          style={
            isTransitioning
              ? { viewTransitionName: "loc-hero-image" }
              : undefined
          }
          className={`w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025] ${
            location.imageWidth > location.imageHeight
              ? "aspect-[16/9] lg:h-full"
              : "aspect-[4/5]"
          }`}
        />
      </a>

      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
          isLead ? "lg:col-span-5" : ""
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium tracking-wider text-[var(--text-secondary)] uppercase">
              {location.mall}
            </span>
            {location.rating !== null ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                <Star
                  size={14}
                  weight="fill"
                  className="text-[var(--accent-crimson)]"
                  aria-hidden="true"
                />
                <span>{location.rating.toFixed(1)}</span>
              </span>
            ) : (
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                Official Site
              </span>
            )}
          </div>

          <h3
            style={
              isTransitioning
                ? {
                    viewTransitionName: "loc-hero-title",
                    width: "fit-content",
                  }
                : { width: "fit-content" }
            }
            className={`mt-3 font-[var(--font-display)] font-semibold tracking-tight text-[var(--text-primary)] ${
              isLead ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
            }`}
          >
            <a
              href={`/locations/${location.slug}/`}
              onClick={(e) => {
                e.preventDefault();
                onSelect(location.slug, e.currentTarget);
              }}
              className="hover:text-[var(--accent-crimson)] transition-colors"
            >
              {location.shortName}
            </a>
          </h3>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {location.category}
            {location.established ? ` | ${location.established}` : ""}
          </p>

          <dl className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
            <div className="flex items-start gap-2.5">
              <MapPin
                size={16}
                weight="regular"
                className="mt-0.5 shrink-0 text-[var(--text-primary)]"
                aria-hidden="true"
              />
              <dd className="leading-snug">{location.shortAddress}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock
                size={16}
                weight="regular"
                className="shrink-0 text-[var(--text-primary)]"
                aria-hidden="true"
              />
              <dd className="font-mono text-xs">{location.hoursToday}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone
                size={16}
                weight="regular"
                className="shrink-0 text-[var(--text-primary)]"
                aria-hidden="true"
              />
              <dd className="font-mono text-xs">{location.phone}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
          <a
            href={`/locations/${location.slug}/`}
            onClick={(e) => {
              e.preventDefault();
              onSelect(location.slug, e.currentTarget);
            }}
            className="tactile-press inline-flex items-center gap-2 rounded-[2px] bg-[var(--btn-bg)] px-4 py-2.5 text-xs font-semibold tracking-wide text-[var(--btn-fg)] uppercase transition-colors hover:bg-[var(--btn-hover)]"
          >
            <span>View Boutique</span>
            <ArrowRight size={14} weight="regular" aria-hidden="true" />
          </a>

          {location.gmbVerified && (
            <span
              className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]"
              title="Data verified from Google Business Profile"
            >
              <SealCheck
                size={15}
                weight="regular"
                className="text-[var(--accent-crimson)]"
                aria-hidden="true"
              />
              <span>GMB</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
