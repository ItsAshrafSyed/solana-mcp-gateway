const submissionEmail = "syed.17546@gmail.com";

export function submissionMailto(request: {
  name: string;
  url: string;
  description: string;
  contact: string;
}) {
  const subject = `Solana MCP submission: ${request.name.trim()}`;
  const body = [
    `Server name: ${request.name.trim()}`,
    `Project or documentation URL: ${request.url.trim()}`,
    `Contact email: ${request.contact.trim()}`,
    "",
    "Description:",
    request.description.trim(),
  ].join("\n");
  return `mailto:${submissionEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
