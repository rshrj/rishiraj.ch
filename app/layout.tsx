import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { headers } from "next/headers";
import "katex/dist/katex.min.css";
import "./globals.css";

// Helvetica Neue is preferred (see globals.css); Inter / Inter Tight are the
// webfont fallback for platforms without it (Windows, Android, Linux). No
// webfont mono — code blocks fall back to the system monospace stack. Exposed
// as CSS variables that globals.css maps into Tailwind's font tokens.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rishiraj.ch"),
  title: "Rishi Raj",
  description:
    "Rishi Raj, PhD — scientific computing, C++/Python, HPC and data compression. Building lossless compression for the CMS experiment at CERN.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Locale is set on the response header by proxy.ts; the root layout is the one
  // place that header is reliably available (see CLAUDE.md).
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";

  return (
    <html lang={locale}>
      <body
        className={`${inter.variable} ${interTight.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
