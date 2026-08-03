import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { buildPersonSchema } from "@/lib/person-schema";
import { RevealController } from "@/components/RevealController";
import "./globals.css";

const sebSans = localFont({
  src: "./fonts/SebSansVar.woff2",
  variable: "--font-seb-sans",
  weight: "100 900",
  display: "swap",
});

// Runs before first paint. The `js` class arms the entrance animation's hidden
// state, so without JavaScript the page simply renders visible.
const themeScript = `(function(){document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');var d=t==='dark';document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://victoriacastle.com"),
  title: "Victoria Castle — Product Marketing",
  description:
    "Hey, I'm Victoria Castle, a product marketer. I run GTM strategy at Daltile—product launches, influencer campaigns, and 2,000+ in-store assets for national retail partners. Open to Product Marketing roles in tech.",
  keywords: [
    "product marketing",
    "PMM",
    "marketing associate",
    "GTM",
    "Victoria Castle",
  ],
  authors: [{ name: "Victoria Castle" }],
  alternates: {
    canonical: "https://victoriacastle.com",
  },
  openGraph: {
    title: "Victoria Castle — Product Marketing",
    description:
      "Hey, I'm Victoria Castle, a product marketer. I run GTM strategy at Daltile—product launches, influencer campaigns, and 2,000+ in-store assets for national retail partners.",
    type: "website",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = buildPersonSchema();

  return (
    <html
      lang="en"
      className={`${sebSans.className} ${sebSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background font-sans">
        <RevealController />
        {children}
      </body>
    </html>
  );
}
