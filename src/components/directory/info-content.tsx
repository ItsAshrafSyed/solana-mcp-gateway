import type { ReactNode } from "react";
import { SubmissionForm } from "./submission-form";

export type InfoPage = "about" | "submit" | "methodology" | "sources";

const pages: Record<InfoPage, ReactNode> = {
  submit: <SubmissionForm />,
  about: (
    <>
      <div className="eyebrow">THE BASICS</div>
      <h2>What is MCP?</h2>
      <p>
        The Model Context Protocol gives AI applications a standard way to use
        tools and data from other services. A Solana MCP server can expose
        blockchain queries, developer documentation, or onchain actions to a
        compatible client.
      </p>
      <p>
        This directory helps you find those servers and visit their setup
        instructions.
      </p>
      <a
        href="https://modelcontextprotocol.io/introduction"
        target="_blank"
        rel="noopener noreferrer"
      >
        Read the MCP introduction ↗
      </a>
    </>
  ),
  methodology: (
    <>
      <div className="eyebrow">CATALOG NOTES</div>
      <h2>Source-linked, clearly labeled.</h2>
      <p>
        Listings were researched on November 29, 2026 using project repositories
        and provider documentation. Ecosystem maintained means the linked source
        belongs to the named ecosystem provider. Community listings are
        independent implementations.
      </p>
      <p>
        Hosted means the project documents a remote integration. Local means
        installation is required. These labels are not uptime tests, security
        audits, or pricing guarantees. Check the project documentation before
        connecting.
      </p>
      <p>
        The catalog includes Solana-specific servers and multichain servers with
        documented Solana use cases. Separate documentation and execution
        servers are listed independently. Coverage is curated and is not
        exhaustive.
      </p>
      <p>
        Servers can appear in several relevant categories. Category counts can
        overlap; All servers counts each listing once.
      </p>
    </>
  ),
  sources: (
    <>
      <div className="eyebrow">SOURCES & CREDITS</div>
      <h2>Built on public sources.</h2>
      <p>Each listing links to its project’s repository or documentation.</p>
      <p>
        Discovery sources:{" "}
        <a
          href="https://github.com/sendaifun/awesome-solana-mcp-servers"
          target="_blank"
          rel="noopener noreferrer"
        >
          SendAI’s Solana MCP list
        </a>{" "}
        and{" "}
        <a
          href="https://github.com/hive-intel/awesome-crypto-mcp-servers"
          target="_blank"
          rel="noopener noreferrer"
        >
          Hive’s crypto MCP list
        </a>
        .
      </p>
      <p>
        Directory inspiration:{" "}
        <a
          href="https://freecryptoapis.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          freecryptoAPIs
        </a>
        . This is an independent project, unaffiliated with the listed
        providers.
      </p>
    </>
  ),
};

export function InfoContent({ page }: { page: InfoPage }) {
  return pages[page];
}
