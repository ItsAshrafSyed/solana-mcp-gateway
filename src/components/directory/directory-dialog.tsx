import { useEffect, useRef, useState } from "react";
import { connectionConfig, type McpServer } from "@/lib/catalog";
import { InfoContent, type InfoPage } from "./info-content";

export type DialogContent =
  { kind: "info"; page: InfoPage } | { kind: "server"; server: McpServer };

function ServerDetails({ server }: { server: McpServer }) {
  const [copyLabel, setCopyLabel] = useState("Copy configuration");
  const config = connectionConfig(server);
  async function copy() {
    if (!config) return;
    try {
      await navigator.clipboard.writeText(config);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select and copy the text above");
    }
  }
  return (
    <>
      <div className="eyebrow">{server.category.toUpperCase()}</div>
      <h2 id="dialog-title">{server.name}</h2>
      <p>By {server.publisher}</p>
      <p>{server.description}</p>
      <div className="metadata">
        <span>{server.mode}</span>
        <span>{server.kind} maintained</span>
        {server.relatedCategories?.map((category) => (
          <span key={category}>{category}</span>
        ))}
        {server.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {config ? (
        <>
          <p>
            Remote endpoint configuration. Check your client’s format and the
            provider’s authentication requirements.
          </p>
          <pre>{config}</pre>
          <button className="copy" onClick={copy}>
            {copyLabel}
          </button>
        </>
      ) : (
        <p>
          Visit the project documentation for installation and access
          requirements.
        </p>
      )}
      <br />
      <a
        className="modal-action"
        href={server.source}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open project documentation ↗
      </a>
      <p>
        Source researched Nov 29, 2026. Server execution has not been tested.
      </p>
    </>
  );
}

export function DirectoryDialog({
  content,
  onClose,
}: {
  content: DialogContent;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      id="detail"
      aria-label={
        content.kind === "server"
          ? content.server.name
          : "Directory information"
      }
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          onClose();
      }}
    >
      <button id="close-dialog" aria-label="Close dialog" onClick={onClose}>
        ×
      </button>
      {content.kind === "server" ? (
        <ServerDetails server={content.server} />
      ) : (
        <InfoContent page={content.page} />
      )}
    </dialog>
  );
}
