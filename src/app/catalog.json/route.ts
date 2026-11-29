import { catalog } from "@/data/catalog";

export function GET() {
  return Response.json(catalog, {
    headers: {
      "Content-Disposition": 'attachment; filename="solana-mcp-catalog.json"',
    },
  });
}
