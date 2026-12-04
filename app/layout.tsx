import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { NavigationScrollBehavior } from "@/components/navigation-scroll-behavior";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Anshu Kumari — Psychology, People & Experience",
  description:
    "Anshu Kumari explores people, decisions, research, and the experiences we build around them.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <NavigationScrollBehavior />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
