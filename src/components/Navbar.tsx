import { Moon, Phone, Sun } from "@phosphor-icons/react";
import { BRAND_INFO, LOCATIONS, getLocationBySlug } from "../data/locations";

interface NavbarProps {
  activeRoute: "home" | "contact" | "location";
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onNavigateHome: () => void;
  onNavigateLocations: () => void;
  onNavigateContact: () => void;
}

export function Navbar({
  activeRoute,
  theme,
  onToggleTheme,
  onNavigateHome,
  onNavigateLocations,
  onNavigateContact,
}: NavbarProps) {
  const sector83 = getLocationBySlug("sector-83") ?? LOCATIONS[0];
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="group flex min-w-0 items-center gap-3 text-[var(--text-primary)] no-underline"
          aria-label="Gentlemen Cut and Stitch - All Locations"
        >
          <img
            src="/images/brand-logo.jpeg"
            alt="Gentlemen Cut & Stitch — The Raymond Shop logo"
            width={112}
            height={37}
            decoding="async"
            className="h-9 w-auto shrink-0 rounded-[2px] border border-[var(--border-subtle)] object-contain bg-[#0b0b0d]"
          />
          <div className="hidden min-w-0 sm:block">
            <span className="block truncate font-[var(--font-display)] text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              {BRAND_INFO.name}
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-[var(--text-secondary)]">
              {BRAND_INFO.subtitle}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3 sm:gap-6"
        >
          <a
            href="/#directory"
            onClick={(e) => {
              e.preventDefault();
              onNavigateLocations();
            }}
            aria-current={activeRoute === "home" ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 py-1 text-xs sm:text-sm font-medium transition-colors ${
              activeRoute === "home"
                ? "border-[var(--accent-crimson)] text-[var(--text-primary)]"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <span className="hidden sm:inline">All </span>Locations
          </a>

          <a
            href="/contact/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateContact();
            }}
            aria-current={activeRoute === "contact" ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 py-1 text-xs sm:text-sm font-medium transition-colors ${
              activeRoute === "contact"
                ? "border-[var(--accent-crimson)] text-[var(--text-primary)]"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light monochrome theme"
                : "Switch to dark monochrome theme"
            }
            className="tactile-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            {theme === "dark" ? (
              <Sun size={18} weight="regular" aria-hidden="true" />
            ) : (
              <Moon size={18} weight="regular" aria-hidden="true" />
            )}
          </button>

          <a
            href={sector83.phoneHref}
            aria-label={`Call ${sector83.phone}`}
            className="tactile-press inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-[2px] bg-[var(--btn-bg)] px-3 sm:px-4 text-xs font-semibold tracking-wide text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
          >
            <Phone size={15} weight="regular" aria-hidden="true" />
            <span className="hidden font-mono sm:inline">{sector83.phone}</span>
            <span className="uppercase sm:hidden">Call</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
