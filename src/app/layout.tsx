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
  title:
    "Smile Architect Orthodontic Center & Dental Clinic | Patil Colony, Nashik",
  description:
    "Orthodontic center and family dental practice near Vidya Vikas Circle, Nashik since 2011. Led by Dr. Digvijay Patil (MDS, Manipal) and Dr. Shweta Patil (BDS, MUHS). 4.9★ Google Rating (474+ reviews).",
  keywords: [
    "Smile Architect Nashik",
    "Orthodontist in Nashik",
    "Dr Digvijay Patil",
    "Dr Shweta Patil",
    "Clear Aligners Nashik",
    "Braces Patil Colony",
    "Dentist Vidya Vikas Circle",
    "Root Canal Treatment Nashik",
  ],
  openGraph: {
    title: "Smile Architect Orthodontic Center & Dental Clinic, Nashik",
    description:
      "Orthodontics and family dental care near Vidya Vikas Circle, Nashik since 2011. 4.9★ Google Rating (474+ reviews) · ThreeBestRated Top 3 Orthodontists.",
    type: "website",
    locale: "en_IN",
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
