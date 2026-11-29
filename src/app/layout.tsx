import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solana MCP Atlas | Find your next connection",
  description:
    "Discover Solana MCP servers for developer tools, RPC infrastructure, analytics, wallets, and trading integrations.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
