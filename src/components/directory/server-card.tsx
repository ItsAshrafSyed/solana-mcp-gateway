import Image from "next/image";
import { useState } from "react";
import type { McpServer } from "@/lib/catalog";

export function ServerCard({
  server,
  onSelect,
}: {
  server: McpServer;
  onSelect: (server: McpServer) => void;
}) {
  const [failedLogo, setFailedLogo] = useState<string>();
  const logo = server.logo !== failedLogo ? server.logo : undefined;
  return (
    <article className="card">
      <div className="card-top">
        <span
          className={`server-icon ${logo ? "product-logo" : server.color}`}
          aria-hidden="true"
        >
          {logo ? (
            <Image
              src={logo}
              alt=""
              width={28}
              height={28}
              className="server-logo"
              unoptimized
              onError={() => setFailedLogo(logo)}
            />
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="7" rx="2" />
              <rect x="3" y="14" width="18" height="7" rx="2" />
              <path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" />
            </svg>
          )}
        </span>
        {server.featured && <span className="badge">FEATURED</span>}
      </div>
      <h3>{server.name}</h3>
      <div className="publisher">by {server.publisher}</div>
      <p>{server.description}</p>
      <div className="tags">
        {server.tags.slice(0, 2).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="card-bottom">
        <span className="mode">{server.mode} server</span>
        <button
          onClick={() => onSelect(server)}
          aria-label={`View ${server.name} details`}
          aria-haspopup="dialog"
        >
          View server ↗
        </button>
      </div>
    </article>
  );
}
