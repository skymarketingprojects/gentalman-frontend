import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "motion/react";
import { getLocationBySlug } from "./data/locations";
import { applyRouteSeo } from "./lib/seo";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LocationsIndex } from "./components/LocationsIndex";
import { LocationDetail } from "./components/LocationDetail";
import { ContactPage } from "./components/ContactPage";

type AppRoute =
  | { type: "home" }
  | { type: "contact" }
  | { type: "location"; slug: string };

function parseRouteFromWindow(): AppRoute {
  const hash = window.location.hash;
  if (hash === "#/contact" || hash === "#/contact/") {
    return { type: "contact" };
  }
  if (hash.startsWith("#/locations/")) {
    const slug = hash.slice("#/locations/".length).replace(/\/+$/, "");
    if (getLocationBySlug(slug)) return { type: "location", slug };
  }

  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  if (pathname === "/contact") {
    return { type: "contact" };
  }
  if (pathname.startsWith("/locations/")) {
    const slug = pathname.slice("/locations/".length);
    if (getLocationBySlug(slug)) return { type: "location", slug };
  }

  return { type: "home" };
}

function routeKey(route: AppRoute): string {
  return route.type === "location" ? `location:${route.slug}` : route.type;
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromWindow());
  const [transitioningSlug, setTransitioningSlug] = useState<string | null>(
    null
  );
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );

  // Sync document title, meta tags, canonical URL, and JSON-LD per route
  useEffect(() => {
    if (route.type === "contact") {
      applyRouteSeo("contact");
    } else if (route.type === "location") {
      applyRouteSeo(getLocationBySlug(route.slug));
    } else {
      applyRouteSeo(undefined);
    }
  }, [route]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const handlePop = () => {
      const nextRoute = parseRouteFromWindow();
      const apply = () => setRoute(nextRoute);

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
    (target: AppRoute, scrollTarget?: "directory") => {
      if (routeKey(target) === routeKey(route)) {
        if (target.type === "home" && scrollTarget === "directory") {
          scrollToDirectory();
        }
        return;
      }

      const updateHistory = () => {
        const nextUrl =
          target.type === "location"
            ? `/locations/${target.slug}/`
            : target.type === "contact"
              ? "/contact/"
              : "/";
        const nextHash =
          target.type === "location"
            ? `#/locations/${target.slug}`
            : target.type === "contact"
              ? "#/contact"
              : "#/";
        try {
          if (window.location.protocol !== "file:") {
            window.history.pushState({ route: target }, "", nextUrl);
          } else {
            window.location.hash = nextHash;
          }
        } catch {
          window.location.hash = nextHash;
        }
      };

      const commit = () => {
        flushSync(() => {
          setRoute(target);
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
        const activeSlug =
          target.type === "location"
            ? target.slug
            : route.type === "location"
              ? route.slug
              : null;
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
    [route, scrollToDirectory]
  );

  const activeLocation =
    route.type === "location" ? getLocationBySlug(route.slug) : null;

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
          activeRoute={route.type}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigateHome={() => navigateWithTransition({ type: "home" })}
          onNavigateLocations={() =>
            navigateWithTransition({ type: "home" }, "directory")
          }
          onNavigateContact={() => navigateWithTransition({ type: "contact" })}
        />

        {route.type === "contact" ? (
          <ContactPage
            onNavigateHome={() => navigateWithTransition({ type: "home" })}
            onSelectLocation={(slug) =>
              navigateWithTransition({ type: "location", slug })
            }
          />
        ) : activeLocation ? (
          <LocationDetail
            location={activeLocation}
            onNavigateHome={() => navigateWithTransition({ type: "home" })}
            onSelectLocation={(slug) =>
              navigateWithTransition({ type: "location", slug })
            }
          />
        ) : (
          <LocationsIndex
            transitioningSlug={transitioningSlug}
            onSelectLocation={(slug) =>
              navigateWithTransition({ type: "location", slug })
            }
          />
        )}

        <Footer
          onNavigateHome={() => navigateWithTransition({ type: "home" })}
          onNavigateContact={() => navigateWithTransition({ type: "contact" })}
          onSelectLocation={(slug) =>
            navigateWithTransition({ type: "location", slug })
          }
        />
      </div>
    </MotionConfig>
  );
}

export default App;
