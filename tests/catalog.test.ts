import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { catalog } from "../src/data/catalog.ts";
import {
  categories,
  connectionConfig,
  defaultFilters,
  filterServers,
  matchesCategory,
} from "../src/lib/catalog.ts";

test("migration preserves every original listing and default ordering", () => {
  assert.deepEqual(
    catalog.slice(0, 15).map(({ logo, relatedCategories, ...entry }) => entry),
    JSON.parse(
      readFileSync(new URL("./catalog-baseline.json", import.meta.url), "utf8"),
    ),
  );
  assert.deepEqual(filterServers(catalog, defaultFilters), catalog);
  assert.equal(
    new Set(catalog.map((server) => server.id)).size,
    catalog.length,
  );
});
test("search matches names, maintainers, and tags without case or surrounding whitespace", () => {
  for (const query of [" HELIUS ", "Helius Labs", "DAS"]) {
    assert.deepEqual(
      filterServers(catalog.slice(0, 15), { ...defaultFilters, query }).map(
        (server) => server.id,
      ),
      ["helius"],
    );
  }
});
test("filters compose and empty results stay empty", () => {
  assert.equal(
    filterServers(catalog.slice(0, 15), { ...defaultFilters, hosted: true })
      .length,
    3,
  );
  assert.deepEqual(
    filterServers(catalog.slice(0, 15), {
      ...defaultFilters,
      category: "Analytics",
      hosted: true,
      ecosystem: true,
    }).map((server) => server.id),
    ["vybe"],
  );
  assert.equal(
    filterServers(catalog, { ...defaultFilters, query: "no-such-server" })
      .length,
    0,
  );
});
test("alphabetical sort does not mutate the source catalog", () => {
  const original = catalog.map((server) => server.id);
  const sorted = filterServers(catalog, { ...defaultFilters, sort: "name" });
  assert.deepEqual(
    sorted.map((server) => server.name),
    catalog.map((server) => server.name).sort((a, b) => a.localeCompare(b)),
  );
  assert.deepEqual(
    catalog.map((server) => server.id),
    original,
  );
});
test("configuration is available only for documented endpoints", () => {
  assert.deepEqual(JSON.parse(connectionConfig(catalog[0]) ?? "null"), {
    mcpServers: { solana: { url: "https://mcp.solana.com/mcp" } },
  });
  assert.equal(connectionConfig(catalog[1]), null);
  for (const server of catalog)
    assert.equal(new URL(server.source).protocol, "https:");
});

test("all catalog entries have unique sources, valid categories, and documented HTTPS endpoints", () => {
  assert.equal(
    new Set(catalog.map((server) => server.source)).size,
    catalog.length,
  );
  const allowed = categories.map((category) => category.name);
  for (const server of catalog) {
    assert(allowed.includes(server.category), server.id);
    for (const category of server.relatedCategories ?? []) {
      assert(allowed.includes(category), server.id);
      assert.notEqual(category, server.category, server.id);
    }
    assert(server.description.trim().length > 0, server.id);
    assert(server.tags.length > 0, server.id);
    if ("endpoint" in server && server.endpoint) {
      assert.equal(server.mode, "Hosted", server.id);
      assert.equal(new URL(server.endpoint).protocol, "https:", server.id);
    }
  }
});

test("product logos resolve to checked-in local assets", () => {
  const branded = catalog.filter((server) => server.logo);
  assert(branded.length > 0);
  for (const server of branded) {
    assert(server.logo?.startsWith("/logos/"));
    const bytes = readFileSync(
      new URL(`../public${server.logo}`, import.meta.url),
    );
    assert(bytes.length > 50, server.id);
  }
});

test("the simplified categories cover every listing and include Aurus and Altitude", () => {
  const categoryNames = categories
    .filter((category) => category.name !== "All servers")
    .map((category) => category.name);
  assert.deepEqual(categoryNames, [
    "Wallets",
    "DeFi",
    "Bridges",
    "Payments",
    "RPC",
    "Market data",
    "Analytics",
    "Oracles",
    "Bots & automation",
    "Developer tools",
  ]);
  const groups = categoryNames.map((category) =>
    filterServers(catalog, { ...defaultFilters, category }),
  );
  assert.equal(
    new Set(groups.flat().map((server) => server.id)).size,
    catalog.length,
  );
  assert(groups.every((group) => group.length > 0));
  for (const [id, category, endpoint] of [
    ["aurus", "Wallets", "https://aur.us/mcp"],
    ["altitude", "Payments", "https://mcp.altitude.xyz/mcp"],
  ]) {
    const server = catalog.find((server) => server.id === id);
    assert(server, id);
    assert.equal(server.category, category);
    assert.equal(server.endpoint, endpoint);
    assert(server.logo);
  }
});

test("capability filters find a server once without changing its primary category", () => {
  const aurus = catalog.find((server) => server.id === "aurus");
  assert(aurus);
  assert.equal(aurus.category, "Wallets");
  for (const category of categories.map((category) => category.name)) {
    const results = filterServers(catalog, { ...defaultFilters, category });
    assert.equal(
      new Set(results.map((server) => server.id)).size,
      results.length,
    );
  }
  for (const category of [
    "Wallets",
    "DeFi",
    "Bots & automation",
  ] satisfies import("../src/lib/catalog.ts").Category[]) {
    assert(matchesCategory(aurus, category));
    assert.equal(
      filterServers(catalog, { ...defaultFilters, category }).filter(
        (server) => server.id === "aurus",
      ).length,
      1,
    );
  }
  const altitude = catalog.find((server) => server.id === "altitude");
  assert(altitude);
  assert(matchesCategory(altitude, "Payments"));
  assert(!matchesCategory(altitude, "Wallets"));
  assert(
    filterServers(catalog, { ...defaultFilters, category: "Bridges" }).some(
      (server) => server.id === "debridge",
    ),
  );
  assert(
    filterServers(catalog, { ...defaultFilters, category: "Oracles" }).some(
      (server) => server.id === "pyth",
    ),
  );
});
