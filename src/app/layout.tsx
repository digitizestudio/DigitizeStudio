import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { StudioProvider } from "@/context/StudioContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digitize Studio — Performance Digital Marketing & Growth Platform",
  description:
    "Full-funnel digital marketing studio specializing in Meta & Google Ads scaling, CRO funnels, technical SEO, Klaviyo retention, and first-party attribution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body>
        <StudioProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </StudioProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
