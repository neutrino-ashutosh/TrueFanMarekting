import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.title} | truefan.info`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: "Zero studio cost. Legal handled. From start to ad launch in 7 days.",
    url: site.url,
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#6258E9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
