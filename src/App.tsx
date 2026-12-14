import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "motion/react";
import { getLocationBySlug } from "./data/locations";
import { applyRouteSeo } from "./lib/seo";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LocationsIndex } from "./components/LocationsIndex";
import { LocationDetail } from "./components/LocationDetail";

function parseRouteFromWindow(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith("#/locations/")) {
    const slug = hash.slice("#/locations/".length).replace(/\/+$/, "");
    if (getLocationBySlug(slug)) return slug;
  }

  const pathname = window.location.pathname;
  if (pathname.startsWith("/locations/")) {
    const slug = pathname.slice("/locations/".length).replace(/\/+$/, "");
    if (getLocationBySlug(slug)) return slug;
  }

  return null;
}

export function App() {
  const [currentSlug, setCurrentSlug] = useState<string | null>(() =>
    parseRouteFromWindow()
  );
  const [transitioningSlug, setTransitioningSlug] = useState<string | null>(
    null
  );
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );

  // Sync document title, meta tags, canonical URL, and JSON-LD per route
  useEffect(() => {
    const active = currentSlug ? getLocationBySlug(currentSlug) : undefined;
    applyRouteSeo(active);
  }, [currentSlug]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const handlePop = () => {
      const nextSlug = parseRouteFromWindow();
      const apply = () => setCurrentSlug(nextSlug);

      if (typeof document.startViewTransition === "function") {
        const transition = document.startViewTransition(() => {
          flushSync(apply);
        });
        transition.finished.finally(() => {
          document.getElementById("page-heading")?.focus();
        });
      } else {
        apply();
        window.requestAnimationFrame(() => {
          document.getElementById("page-heading")?.focus();
        });
      }
    };

    window.addEventListener("popstate", handlePop);
    window.addEventListener("hashchange", handlePop);
    return () => {
      window.removeEventListener("popstate", handlePop);
      window.removeEventListener("hashchange", handlePop);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("gentelman-theme", next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const scrollToDirectory = useCallback(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const el = document.getElementById("directory");
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      document
        .getElementById("directory-heading")
        ?.focus({ preventScroll: true });
    }
  }, []);

  const navigateWithTransition = useCallback(
    (targetSlug: string | null, scrollTarget?: "directory") => {
      if (targetSlug === currentSlug) {
        if (targetSlug === null && scrollTarget === "directory") {
          scrollToDirectory();
        }
        return;
      }

      const updateHistory = () => {
        const nextUrl = targetSlug ? `/locations/${targetSlug}/` : "/";
        try {
          if (window.location.protocol !== "file:") {
            window.history.pushState({ slug: targetSlug }, "", nextUrl);
          } else {
            window.location.hash = targetSlug
              ? `#/locations/${targetSlug}`
              : "#/";
          }
        } catch {
          window.location.hash = targetSlug
            ? `#/locations/${targetSlug}`
            : "#/";
        }
      };

      const commit = () => {
        flushSync(() => {
          setCurrentSlug(targetSlug);
        });
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      };

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (
        !prefersReduced &&
        typeof document.startViewTransition === "function"
      ) {
        const activeSlug = targetSlug ?? currentSlug;
        flushSync(() => {
          setTransitioningSlug(activeSlug);
        });

        updateHistory();
        const transition = document.startViewTransition(() => {
          commit();
        });

        transition.finished.finally(() => {
          setTransitioningSlug(null);
          if (scrollTarget === "directory") {
            scrollToDirectory();
          } else {
            document.getElementById("page-heading")?.focus();
          }
        });
      } else {
        updateHistory();
        commit();
        window.requestAnimationFrame(() => {
          if (scrollTarget === "directory") {
            scrollToDirectory();
          } else {
            document.getElementById("page-heading")?.focus();
          }
        });
      }
    },
    [currentSlug, scrollToDirectory]
  );

  const activeLocation = currentSlug ? getLocationBySlug(currentSlug) : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[2px] focus:bg-[var(--btn-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--btn-fg)]"
        >
          Skip to main content
        </a>
        <Navbar
          currentSlug={currentSlug}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigateHome={() => navigateWithTransition(null)}
          onNavigateLocations={() => navigateWithTransition(null, "directory")}
        />

        {activeLocation ? (
          <LocationDetail
            location={activeLocation}
            onNavigateHome={() => navigateWithTransition(null)}
            onSelectLocation={(slug) => navigateWithTransition(slug)}
          />
        ) : (
          <LocationsIndex
            transitioningSlug={transitioningSlug}
            onSelectLocation={(slug) => navigateWithTransition(slug)}
          />
        )}

        <Footer
          onNavigateHome={() => navigateWithTransition(null)}
          onSelectLocation={(slug) => navigateWithTransition(slug)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
