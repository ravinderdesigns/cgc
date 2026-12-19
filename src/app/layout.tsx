import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0755DB",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cgc.edu.in"),
  title: "Chandigarh Group of Colleges, Landran (CGC) | The Future Is Yours to Create",
  description:
    "Chandigarh Group of Colleges (CGC Landran) — NAAC A+ accredited institution in Mohali, Punjab. 25 years of legacy, 50+ programs across 6 institutions, ₹1.14 Cr PA highest package, 3,300+ patents filed. Admissions Open 2027.",
  openGraph: {
    title: "Chandigarh Group of Colleges, Landran | The Future Is Yours to Create",
    description:
      "NAAC A+ accredited institution in Mohali, Punjab. Explore 50+ programs, RISE research, 10,000+ placement offers, and global partnerships.",
    url: "https://www.cgc.edu.in/",
    siteName: "CGC Landran",
    type: "website",
    images: [
      {
        url: "/assets/hero/hero_main.webp",
        width: 1440,
        height: 810,
        alt: "Chandigarh Group of Colleges, Landran",
      },
    ],
  },
  icons: {
    icon: "/assets/cgc/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body
        suppressHydrationWarning
        className="antialiased selection:bg-[#F8CD42] selection:text-[#111C29]"
      >
        {children}
      </body>
    </html>
  );
}
