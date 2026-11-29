import { categories } from "@/lib/catalog";
import type { InfoPage } from "./info-content";

type InfoProps = { onInfo: (page: InfoPage) => void };

export function SiteHeader({ onInfo }: InfoProps) {
  return (
    <header>
      <a href="/" className="brand" aria-label="Solana MCP Atlas home">
        <span className="brand-icon">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span>
          solana<span className="muted">mcp</span>
          <span className="brand-tag">ATLAS</span>
        </span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#directory" className="active">
          Directory
        </a>
        <button onClick={() => onInfo("about")}>
          About MCP <span>↗</span>
        </button>
        <button className="submit" onClick={() => onInfo("submit")}>
          Submit a server <span>＋</span>
        </button>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="dot"></span> THE SOLANA MCP DIRECTORY{" "}
          <span className="version">V0.1</span>
        </div>
        <h1>
          Your next connection.
          <br />
          <span>All in one place.</span>
        </h1>
        <p>
          Discover the MCP servers connecting AI to Solana.
          <br />
          Find the right tools. Build something that matters.
        </p>
        <div className="hero-links">
          <a href="#directory">
            Explore the directory <span>↓</span>
          </a>
        </div>
      </div>
      <div className="orbit" aria-hidden="true">
        <div className="orbit-ring ring-one"></div>
        <div className="orbit-ring ring-two"></div>
        <div className="orbit-ring ring-three"></div>
        <div className="orbit-line line-one"></div>
        <div className="orbit-line line-two"></div>
        <div className="node n1">⌘</div>
        <div className="node n2">{"{ }"}</div>
        <div className="node n3">↗</div>
        <div className="node n4">◈</div>
        <div className="core">
          <div className="brand-icon">
            <i></i>
            <i></i>
            <i></i>
          </div>
        </div>
        <span className="orbit-label">THE ECOSYSTEM, CONNECTED</span>
      </div>
    </section>
  );
}

export function CatalogStats({
  total,
  hosted,
}: {
  total: number;
  hosted: number;
}) {
  return (
    <section className="stats" aria-label="Catalog overview">
      <div>
        <strong>{total}</strong>
        <span>MCP servers indexed</span>
      </div>
      <div>
        <strong>{categories.length - 1}</strong>
        <span>Categories</span>
      </div>
      <div>
        <strong>{hosted}</strong>
        <span>Hosted integrations</span>
      </div>
      <div className="catalog-date">
        <span className="dot"></span>
        <span>
          Source-linked catalog
          <br />
          <small>Researched Nov 29, 2026</small>
        </span>
      </div>
    </section>
  );
}

export function SiteFooter({ onInfo }: InfoProps) {
  return (
    <footer>
      <a className="footer-brand" href="/">
        solana<span className="muted">mcp</span> <small>ATLAS</small>
      </a>
      <span>An independent directory for the Solana ecosystem.</span>
      <button onClick={() => onInfo("sources")}>Sources & credits ↗</button>
    </footer>
  );
}
