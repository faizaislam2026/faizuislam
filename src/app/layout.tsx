import type { Metadata } from "next";
import { Playfair_Display, Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const bn = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "600"], variable: "--font-bn" });
const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: "Faiza Islam | Graphic & Web Designer",
  description: "Portfolio of Faiza Islam, a Graphic & Web Designer from Bangladesh creating visual identities and elegant digital experiences.",
  alternates: { canonical: "/" },
  openGraph: { title: "Faiza Islam | Graphic & Web Designer", description: "Visual identities and elegant digital experiences.", url, type: "website" },
  twitter: { card: "summary_large_image", title: "Faiza Islam | Graphic & Web Designer" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "Person", name: "Faiza Islam", jobTitle: "Graphic & Web Designer", email: "faizaislam2976@gmail.com", url, address: { "@type": "PostalAddress", addressLocality: "Lakshmipur", addressCountry: "BD" } };
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${serif.variable} ${body.variable} ${bn.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {children}
      </body>
    </html>
  );
}
