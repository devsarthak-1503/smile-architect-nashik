import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smile-architect-nashik.vercel.app"),
  title: {
    default:
      "Smile Architect Orthodontic Center & Dental Clinic — Nashik",
    template: "%s | Smile Architect Nashik",
  },
  description:
    "Orthodontic center and family dental practice near Vidya Vikas Circle, Patil Colony, Nashik since 2011. Led by Dr. Digvijay Patil (MDS, Manipal) and Dr. Shweta Patil (BDS, MUHS). 4.9★ Google Rating (474+ verified reviews).",
  applicationName: "Smile Architect Nashik",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Smile Architect Nashik",
    "Smile Architect Orthodontic Center & Dental Clinic",
    "Orthodontist in Nashik",
    "Dr Digvijay Patil",
    "Dr Shweta Patil",
    "Clear Aligners Nashik",
    "Braces Patil Colony",
    "Dentist Vidya Vikas Circle",
    "Root Canal Treatment Nashik",
  ],
  openGraph: {
    title: "Smile Architect Orthodontic Center & Dental Clinic — Nashik",
    description:
      "Dr. Digvijay Patil (MDS, Manipal) & Dr. Shweta Patil · Precision orthodontics & gentle family dental care near Vidya Vikas Circle, Nashik. 4.9★ (474+ Google Reviews) · Est. 2011.",
    url: "/",
    siteName: "Smile Architect Orthodontic Center & Dental Clinic",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smile Architect Orthodontic Center & Dental Clinic — Nashik",
    description:
      "Dr. Digvijay Patil (MDS, Manipal) & Dr. Shweta Patil · 4.9★ (474+ Google Reviews) · Est. 2011 · Patil Colony, Nashik.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102828",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#F7F5F0] font-sans text-[#132322] antialiased selection:bg-[#A68049]/20 selection:text-[#102828]">
        {children}
      </body>
    </html>
  );
}
