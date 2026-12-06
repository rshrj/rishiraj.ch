import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { headers } from "next/headers";
import "./math.css";
import "./globals.css";

// Single neutral grotesque, done right: Inter for body/UI and metadata labels,
// Inter Tight for display headings. No webfont mono — code blocks fall back to
// the system monospace stack. Exposed as CSS variables that globals.css maps
// into Tailwind's font tokens.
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

// Runs before first paint: resolve the theme (stored choice from ThemeToggle,
// else the OS preference) onto <html data-theme> so there's no flash. While no
// choice is stored, keep following OS changes live.
const themeScript = `(function(){try{var d=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)");function a(){var s=null;try{s=localStorage.getItem("theme")}catch(e){}d.dataset.theme=s==="light"||s==="dark"?s:m.matches?"dark":"light"}a();m.addEventListener("change",a)}catch(e){}})()`;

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

  // suppressHydrationWarning: the theme script below sets data-theme on <html>
  // before React hydrates, so the attribute legitimately differs from the server.
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${inter.variable} ${interTight.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
