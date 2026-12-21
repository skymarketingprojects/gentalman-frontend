import { useState, FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Copy,
  EnvelopeSimple,
  MapPin,
  PaperPlaneTilt,
  Phone,
  Scissors,
  SealCheck,
  Star,
  Wheelchair,
  X,
} from "@phosphor-icons/react";
import {
  BRAND_INFO,
  LOCATIONS,
  getLocationBySlug,
} from "../data/locations";

interface ContactPageProps {
  onNavigateHome: () => void;
  onSelectLocation: (slug: string, triggerEl?: HTMLElement | null) => void;
}

const INQUIRY_SERVICES = [
  "Custom Suits & Blazers",
  "Bespoke Bandhgalas & Wedding Wear",
  "Imported Suiting & Shirting Fabrics",
  "Home Measurement & Fitting Service",
  "General Store Inquiry",
] as const;

export function ContactPage({
  onNavigateHome,
  onSelectLocation,
}: ContactPageProps) {
  const sector83 = getLocationBySlug("sector-83") ?? LOCATIONS[0];
  const reduceMotion = useReducedMotion();

  const [copiedAddress, setCopiedAddress] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(INQUIRY_SERVICES[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(sector83.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const bodyText = [
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Service: ${service}`,
      `Boutique: ${sector83.title} (${sector83.shortAddress})`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmittedSummary(bodyText);

    const subject = encodeURIComponent(
      `Boutique Inquiry (${sector83.shortName}): ${service}`
    );
    const body = encodeURIComponent(bodyText);
    window.location.href = `mailto:${BRAND_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyInquiry = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopiedInquiry(true);
      window.setTimeout(() => setCopiedInquiry(false), 2200);
    } catch {
      setCopiedInquiry(false);
    }
  };

  return (
    <main id="main-content" className="min-h-[calc(100dvh-68px)]">
      {/* Breadcrumb + Sector 83 Contact Hero */}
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
              <li
                aria-hidden="true"
                className="font-mono text-[var(--text-secondary)]"
              >
                /
              </li>
              <li
                aria-current="page"
                className="font-mono font-medium text-[var(--text-primary)]"
              >
                Contact
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-crimson)] uppercase">
                  {sector83.mall} · {sector83.shortName}
                </span>
                {sector83.gmbVerified && (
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
                className="mt-3 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.08] outline-none sm:text-4xl lg:text-5xl"
              >
                Contact {BRAND_INFO.name}
              </h1>

              <p className="mt-2.5 text-sm font-medium text-[var(--text-secondary)]">
                {sector83.title}
              </p>

              {sector83.hindiName && (
                <p lang="hi" className="mt-1 text-xs text-[var(--text-secondary)]">
                  {sector83.hindiName}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[var(--border-subtle)] py-3.5 text-sm">
                <span className="font-medium text-[var(--text-primary)]">
                  {sector83.category}
                </span>
                {sector83.rating !== null && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                    <Star
                      size={15}
                      weight="fill"
                      className="text-[var(--accent-crimson)]"
                      aria-hidden="true"
                    />
                    <span>{sector83.rating.toFixed(1)} Stars</span>
                  </span>
                )}
                {sector83.established && (
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {sector83.established}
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
                    {sector83.address}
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
                      {sector83.hoursToday}
                    </span>
                    <span className="mt-0.5 block text-xs text-[var(--text-secondary)]">
                      {sector83.hoursNote}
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
                      href={sector83.phoneHref}
                      className="font-mono text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-crimson)]"
                    >
                      {sector83.phone}
                    </a>
                  </dd>
                </div>

                <div className="flex items-start gap-3">
                  <EnvelopeSimple
                    size={18}
                    weight="regular"
                    className="mt-0.5 shrink-0 text-[var(--text-primary)]"
                    aria-hidden="true"
                  />
                  <dd>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="font-mono text-xs font-semibold break-all text-[var(--text-primary)] hover:text-[var(--accent-crimson)]"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={sector83.phoneHref}
                  className="tactile-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[2px] bg-[var(--btn-bg)] px-5 text-xs font-semibold tracking-wide text-[var(--btn-fg)] uppercase transition-colors hover:bg-[var(--btn-hover)]"
                >
                  <Phone size={15} weight="regular" aria-hidden="true" />
                  <span>Call {sector83.phone}</span>
                </a>

                <a
                  href={sector83.mapsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="tactile-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[2px] border border-[var(--border-strong)] bg-transparent px-5 text-xs font-semibold tracking-wide text-[var(--text-primary)] uppercase transition-colors hover:bg-[var(--bg-surface-elevated)]"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-live="polite"
                  className="tactile-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-medium tracking-wide text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {copiedAddress ? (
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
                  src={sector83.image}
                  alt={sector83.imageAlt}
                  width={sector83.imageWidth}
                  height={sector83.imageHeight}
                  fetchPriority="high"
                  className="aspect-[4/5] max-h-[540px] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form + Sector 83 Details Grid */}
      <section
        aria-label="Direct inquiry and Sector 83 boutique specifications"
        className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 md:py-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Appointment & Measurement Form */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <span className="font-mono text-xs tracking-wider text-[var(--accent-crimson)] uppercase">
                Sapphire 83 Desk
              </span>
              <h2 className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                Book a Fitting or Send an Inquiry
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Share your tailoring or fabric requirement for our Sector 83
                atelier, or call us directly at{" "}
                <a
                  href={sector83.phoneHref}
                  className="font-mono font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-crimson)]"
                >
                  {sector83.phone}
                </a>
                .
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : "contact-name-helper"
                    }
                    className="h-11 w-full rounded-[2px] border border-[var(--border-strong)]/40 bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--border-strong)] focus:outline-none"
                    placeholder="e.g. Aarav Sharma"
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="text-xs font-medium text-[var(--accent-crimson)]"
                    >
                      {errors.name}
                    </p>
                  ) : (
                    <p
                      id="contact-name-helper"
                      className="text-xs text-[var(--text-secondary)]"
                    >
                      Used to address your fitting or fabric inquiry.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-phone"
                    className="text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone
                        ? "contact-phone-error"
                        : "contact-phone-helper"
                    }
                    className="h-11 w-full rounded-[2px] border border-[var(--border-strong)]/40 bg-[var(--bg-canvas)] px-3.5 font-mono text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--border-strong)] focus:outline-none"
                    placeholder="+91-98XXXXXXXX"
                  />
                  {errors.phone ? (
                    <p
                      id="contact-phone-error"
                      role="alert"
                      className="text-xs font-medium text-[var(--accent-crimson)]"
                    >
                      {errors.phone}
                    </p>
                  ) : (
                    <p
                      id="contact-phone-helper"
                      className="text-xs text-[var(--text-secondary)]"
                    >
                      Include country code or 10-digit mobile number for a
                      callback.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-service"
                    className="text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    aria-describedby="contact-service-helper"
                    className="h-11 w-full rounded-[2px] border border-[var(--border-strong)]/40 bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--border-strong)] focus:outline-none"
                  >
                    {INQUIRY_SERVICES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <p
                    id="contact-service-helper"
                    className="text-xs text-[var(--text-secondary)]"
                  >
                    Select a Sector 83 tailoring or fabric service.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase"
                  >
                    Preferred Time &amp; Notes
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-describedby="contact-message-helper"
                    className="w-full rounded-[2px] border border-[var(--border-strong)]/40 bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--border-strong)] focus:outline-none"
                    placeholder="Mention preferred visit time (11 AM - 9 PM), garment type, or home measurement address."
                  />
                  <p
                    id="contact-message-helper"
                    className="text-xs text-[var(--text-secondary)]"
                  >
                    Optional details for our master tailor desk.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="tactile-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[2px] bg-[var(--btn-bg)] px-6 text-xs font-semibold tracking-wide text-[var(--btn-fg)] uppercase transition-colors hover:bg-[var(--btn-hover)]"
                  >
                    <PaperPlaneTilt
                      size={15}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>Send Inquiry via Email</span>
                  </button>
                </div>
              </form>

              {submittedSummary && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-[2px] border border-[var(--border-strong)]/40 bg-[var(--bg-canvas)] p-4"
                >
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    Your email draft has been prepared for {BRAND_INFO.email}.
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    If your mail app did not open automatically, copy the
                    details below or call {sector83.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="tactile-press mt-3 inline-flex h-9 items-center gap-2 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                  >
                    {copiedInquiry ? (
                      <>
                        <Check
                          size={14}
                          weight="regular"
                          className="text-[var(--accent-crimson)]"
                          aria-hidden="true"
                        />
                        <span>Inquiry Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} weight="regular" aria-hidden="true" />
                        <span>Copy Inquiry Details</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Sector 83 Coordinates, Services & Accessibility */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-8 lg:col-span-6"
          >
            <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <h2 className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                Sector 83 Store Coordinates
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <span className="block text-xs text-[var(--text-secondary)]">
                    District
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">
                    {sector83.sector}
                  </span>
                </div>
                <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <span className="block text-xs text-[var(--text-secondary)]">
                    Plus Code
                  </span>
                  <span className="mt-1 block font-mono text-xs text-[var(--text-primary)]">
                    {sector83.plusCode ?? "Listed via address"}
                  </span>
                </div>
                {sector83.coordinates && (
                  <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:col-span-2">
                    <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                      <Compass size={14} weight="regular" aria-hidden="true" />
                      <span>GPS Coordinates</span>
                    </span>
                    <span className="mt-1 block font-mono text-xs text-[var(--text-primary)]">
                      {sector83.coordinates.lat.toFixed(6)},{" "}
                      {sector83.coordinates.lng.toFixed(6)}
                    </span>
                  </div>
                )}
              </div>

              {sector83.highlights.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                    Store Highlights
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {sector83.highlights.map((item) => (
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

            <div className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Scissors
                  size={20}
                  weight="regular"
                  className="text-[var(--text-primary)]"
                  aria-hidden="true"
                />
                <h2 className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  Craft &amp; Services at {sector83.shortName}
                </h2>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {sector83.services.map((item) => (
                  <div
                    key={item}
                    className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-sm font-medium text-[var(--text-primary)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {sector83.accessibility.length > 0 && (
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
                  {sector83.accessibility.map((feat) => (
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
        </div>
      </section>

      {/* Direct Boutique Phone Directory */}
      <section
        aria-labelledby="boutique-desks-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="boutique-desks-heading"
              className="font-[var(--font-display)] text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
            >
              All Gurugram Boutique Desks
            </h2>
            <a
              href={`/locations/${sector83.slug}/`}
              onClick={(e) => {
                e.preventDefault();
                onSelectLocation(sector83.slug, e.currentTarget);
              }}
              className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase hover:text-[var(--text-primary)]"
            >
              Sector 83 Store Page
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6"
              >
                <div>
                  <span className="font-mono text-xs text-[var(--text-secondary)] uppercase">
                    {loc.mall}
                  </span>
                  <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                    <a
                      href={`/locations/${loc.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectLocation(loc.slug, e.currentTarget);
                      }}
                      className="transition-colors hover:text-[var(--accent-crimson)]"
                    >
                      {loc.shortName}
                    </a>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {loc.shortAddress}
                  </p>
                </div>
                <a
                  href={loc.phoneHref}
                  className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-crimson)]"
                >
                  <Phone size={14} weight="regular" aria-hidden="true" />
                  <span>{loc.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
