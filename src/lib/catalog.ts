export type Category =
  | "Wallets"
  | "DeFi"
  | "Bridges"
  | "Payments"
  | "RPC"
  | "Market data"
  | "Analytics"
  | "Oracles"
  | "Bots & automation"
  | "Developer tools";

export const categories = [
  { name: "All servers", symbol: "▦", group: "Browse" },
  { name: "Wallets", symbol: "▱", group: "Finance" },
  { name: "DeFi", symbol: "⇄", group: "Finance" },
  { name: "Bridges", symbol: "⇆", group: "Finance" },
  { name: "Payments", symbol: "↗", group: "Finance" },
  { name: "RPC", symbol: "◇", group: "Data & infrastructure" },
  { name: "Market data", symbol: "⌁", group: "Data & infrastructure" },
  { name: "Analytics", symbol: "▥", group: "Data & infrastructure" },
  { name: "Oracles", symbol: "◎", group: "Data & infrastructure" },
  { name: "Bots & automation", symbol: "⚙", group: "Build & automate" },
  { name: "Developer tools", symbol: "⌘", group: "Build & automate" },
] satisfies { name: Category | "All servers"; symbol: string; group: string }[];

export type McpServer = {
  id: string;
  name: string;
  publisher: string;
  category: Category;
  relatedCategories?: Category[];
  kind: "Ecosystem" | "Community";
  mode: "Hosted" | "Local";
  tags: string[];
  description: string;
  source: string;
  endpoint?: string;
  logo?: string;
  featured?: boolean;
  color: "mint" | "orange" | "violet" | "blue" | "pink" | "yellow";
};

export type CatalogFilters = {
  query: string;
  category: Category | "All servers";
  hosted: boolean;
  ecosystem: boolean;
  sort: "featured" | "name";
};

export const defaultFilters: CatalogFilters = {
  query: "",
  category: "All servers",
  hosted: false,
  ecosystem: false,
  sort: "featured",
};

export function matchesCategory(
  server: McpServer,
  category: Category | "All servers",
) {
  return (
    category === "All servers" ||
    server.category === category ||
    Boolean(server.relatedCategories?.includes(category))
  );
}

export function filterServers(servers: McpServer[], filters: CatalogFilters) {
  const query = filters.query.trim().toLowerCase();
  return servers
    .filter(
      (server) =>
        matchesCategory(server, filters.category) &&
        (!filters.hosted || server.mode === "Hosted") &&
        (!filters.ecosystem || server.kind === "Ecosystem") &&
        [server.name, server.publisher, server.description, ...server.tags]
          .join(" ")
          .toLowerCase()
          .includes(query),
    )
    .sort((a, b) =>
      filters.sort === "name"
        ? a.name.localeCompare(b.name)
        : Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
    );
}

export function connectionConfig(server: McpServer) {
  return server.endpoint
    ? JSON.stringify(
        { mcpServers: { [server.id]: { url: server.endpoint } } },
        null,
        2,
      )
    : null;
}
