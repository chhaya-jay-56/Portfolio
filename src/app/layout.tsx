import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import { AudioProvider } from "@/context/AudioContext";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { ScrollToTop } from "@/components/common/ScrollToTop/ScrollToTop";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif-family",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jay Chhaya | Backend Systems & AI Architect",
  description:
    "19-year-old systems architect building production-grade infrastructure, distributed task queues, and AI voice studios.",
  openGraph: {
    title: "Jay Chhaya | Backend Systems & AI Architect",
    description: "Systems architect building production-grade infrastructure.",
    type: "website",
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
      className={`${instrumentSerif.variable} ${inter.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <AudioProvider>
            <Navbar />
            <div className="pageFrame">
              <main>{children}</main>
              <Footer />
            </div>
            <ScrollToTop />
          </AudioProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

