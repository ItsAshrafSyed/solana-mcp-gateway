"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import {
  categories,
  defaultFilters,
  filterServers,
  matchesCategory,
  type CatalogFilters,
  type McpServer,
} from "@/lib/catalog";
import { DirectoryDialog, type DialogContent } from "./directory-dialog";
import type { InfoPage } from "./info-content";
import { ServerCard } from "./server-card";
import { CatalogStats, Hero, SiteFooter, SiteHeader } from "./site-chrome";

export function Directory({ servers }: { servers: McpServer[] }) {
  const [filters, setFilters] = useState(defaultFilters);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [dialog, setDialog] = useState<DialogContent | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const visible = filterServers(servers, filters);
  const hasFilters =
    filters.query ||
    filters.hosted ||
    filters.ecosystem ||
    filters.category !== "All servers";
  const onInfo = (page: InfoPage) => setDialog({ kind: "info", page });
  const updateFilters = (update: Partial<CatalogFilters>) =>
    setFilters((current) => ({ ...current, ...update }));
  const reset = () =>
    setFilters((current) => ({ ...defaultFilters, sort: current.sort }));

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      const target = event.target;
      if (
        event.key === "/" &&
        !dialog &&
        !(
          target instanceof HTMLElement &&
          (target.matches("input, textarea, select") ||
            target.isContentEditable)
        )
      ) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [dialog]);

  return (
    <>
      <SiteHeader onInfo={onInfo} />
      <main>
        <Hero />
        <CatalogStats
          total={servers.length}
          hosted={servers.filter((server) => server.mode === "Hosted").length}
        />
        <section id="directory" className="directory">
          <aside>
            <div className="side-title">CATEGORIES</div>
            <div className="categories">
              {categories.map((category, index) => (
                <Fragment key={category.name}>
                  {category.group !== "Browse" &&
                    category.group !== categories[index - 1]?.group && (
                      <div className="category-group-title">
                        {category.group}
                      </div>
                    )}
                  <button
                    className={
                      filters.category === category.name ? "selected" : ""
                    }
                    aria-pressed={filters.category === category.name}
                    onClick={() => updateFilters({ category: category.name })}
                  >
                    <span className="cat-icon" aria-hidden="true">
                      {category.symbol}
                    </span>
                    {category.name}
                    <span className="count">
                      {
                        servers.filter((server) =>
                          matchesCategory(server, category.name),
                        ).length
                      }
                    </span>
                  </button>
                </Fragment>
              ))}
            </div>
          </aside>
          <div className="results">
            <div className="directory-heading">
              <div>
                <h2>
                  The directory <span>{visible.length}</span>
                </h2>
                <p>A connection for whatever you’re building.</p>
              </div>
              <div className="view-switch" role="group" aria-label="View style">
                <button
                  className={view === "grid" ? "selected" : ""}
                  aria-label="Grid view"
                  aria-pressed={view === "grid"}
                  onClick={() => setView("grid")}
                >
                  ▦
                </button>
                <button
                  className={view === "list" ? "selected" : ""}
                  aria-label="List view"
                  aria-pressed={view === "list"}
                  onClick={() => setView("list")}
                >
                  ☷
                </button>
              </div>
            </div>
            <div className="search-row">
              <label className="search">
                <span aria-hidden="true">⌕</span>
                <input
                  ref={searchRef}
                  type="search"
                  placeholder="Search servers, tools, or use cases…"
                  aria-label="Search servers"
                  value={filters.query}
                  onChange={(event) =>
                    updateFilters({ query: event.target.value })
                  }
                />
                <kbd>/</kbd>
              </label>
              <label className="sort-label">
                <span className="sr-only">Sort servers</span>
                <select
                  value={filters.sort}
                  onChange={(event) =>
                    updateFilters({
                      sort: event.target.value === "name" ? "name" : "featured",
                    })
                  }
                >
                  <option value="featured">Featured first</option>
                  <option value="name">Name: A–Z</option>
                </select>
              </label>
            </div>
            <div className="filter-row">
              <div>
                <button
                  className="chip"
                  aria-pressed={filters.hosted}
                  onClick={() => updateFilters({ hosted: !filters.hosted })}
                >
                  Hosted <span>↗</span>
                </button>
                <button
                  className="chip"
                  aria-pressed={filters.ecosystem}
                  onClick={() =>
                    updateFilters({ ecosystem: !filters.ecosystem })
                  }
                >
                  Ecosystem maintained
                </button>
                {hasFilters && (
                  <button className="clear" onClick={reset}>
                    Clear filters ×
                  </button>
                )}
              </div>
              <span className="filter-note">Discover. Compare. Connect.</span>
            </div>
            <div
              className={`cards${view === "list" ? " list" : ""}`}
              aria-live="polite"
            >
              {visible.map((server) => (
                <ServerCard
                  key={server.id}
                  server={server}
                  onSelect={(server) => setDialog({ kind: "server", server })}
                />
              ))}
            </div>
            {visible.length === 0 && (
              <div className="empty">
                <h3>No connections found.</h3>
                <p>Try another search or clear your filters.</p>
                <button onClick={reset}>Reset directory</button>
              </div>
            )}
            <p className="directory-footnote">
              Listings link to project documentation. Availability, setup, and
              access requirements can change.{" "}
              <button onClick={() => onInfo("methodology")}>
                How we list servers ↗
              </button>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter onInfo={onInfo} />
      {dialog && (
        <DirectoryDialog content={dialog} onClose={() => setDialog(null)} />
      )}
    </>
  );
}
