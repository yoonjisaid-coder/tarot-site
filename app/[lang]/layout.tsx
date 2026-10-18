import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { SITE_URL } from "@/lib/seo";
import { langFromSegment } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Untold — Free Love Tarot Reading",
  description: "Pick your own cards for love, feelings, contact and reconciliation. A full tarot deck, a clarity card and a message for you. Free, with no sign-up.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

// Root layout for every language: the [lang] segment sets <html lang> in the initial HTML.
export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = langFromSegment((await params).lang);
  if (!lang) notFound();
  return (
    <html lang={lang}>
      <head>
        <meta name="google-site-verification" content="Gtf91rD5nijq9ifro96a9QrGUzet8cTvL87nmRwIXFs" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7433763910312612" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
