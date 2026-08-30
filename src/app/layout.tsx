import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Opportunity Radar",
  description: "Evidence-led discovery of UK B2B business opportunities.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
          <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between px-4 sm:px-6">
            <Link href="/discover" className="flex items-center gap-2.5">
              <span className="flex size-5 items-center justify-center rounded-[3px] border border-accent/40 bg-accent/10 text-accent">
                <svg viewBox="0 0 16 16" className="size-3" fill="none">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.1" />
                  <circle cx="8" cy="8" r="1.4" fill="currentColor" />
                  <path d="M8 1.5V4M8 12V14.5M1.5 8H4M12 8H14.5" stroke="currentColor" strokeWidth="1.1" />
                </svg>
              </span>
              <span className="font-mono text-[13px] font-semibold tracking-tight text-foreground">
                OPPORTUNITY<span className="text-accent">RADAR</span>
              </span>
            </Link>
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1 rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground sm:inline-flex">
                Market: United Kingdom
              </span>
              <span className="inline-flex items-center gap-1 rounded-sm border border-warning/30 bg-warning/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-warning">
                V0 · Mock evidence
              </span>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
