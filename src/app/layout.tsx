import type { Metadata } from "next";
import { Bebas_Neue, Montserrat } from "next/font/google";
import "./globals.css";
import { getLiveFest, SITE_URL } from "@/lib/fest";
import { imageUrl } from "@/sanity/lib/image";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const FALLBACK_DESCRIPTION =
  "Register for COREX - The Ultimate Tech Fest at BVM Holy Cross College. Esports, Coding, Workshops, and more. Join the biggest tech event of the year!";

export async function generateMetadata(): Promise<Metadata> {
  const fest = await getLiveFest().catch(() => null);
  const name = fest?.title ?? "COREX";
  const college = fest?.collegeName ?? "BVM Holy Cross College";
  const description = fest?.seoDescription || FALLBACK_DESCRIPTION;
  const shareImage = imageUrl(fest?.shareImage, 1200, 1200 / 630) ?? `${SITE_URL}/card.jpeg`;
  const title = `${name} | ${college}`;

  return {
    title: `${name} - The Ultimate Tech Fest | ${college}`,
    description,
    keywords: [
      "COREX",
      college,
      "Tech Fest",
      "Esports",
      "Coding Competition",
      "Workshops",
      "Gaming",
      "Technical Events",
      "College Fest",
      "Kerala",
    ],
    authors: [{ name: college }],
    creator: college,
    publisher: college,
    formatDetection: { email: false, address: false, telephone: false },
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      url: SITE_URL,
      siteName: name,
      images: [{ url: shareImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${bebasNeue.variable} ${montserrat.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
