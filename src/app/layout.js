
import { Geist, Geist_Mono } from "next/font/google";
import { cacheLife } from "next/cache";
import "./globals.css";

import Navbar from "@/components/navbar";
import CustomCursor from "@/components/custom-cursor";
import Footer from "@/components/footer";
import GlobalMushroomBackground from "@/components/global-mushroom-background";
import CateringAssistant from "@/components/catering-assistant";

// Copyright year is read once on the server and cached — a client
// component calling new Date() during render fails prerendering.
async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Agaricas Cloud Kitchen | Good Food, Beautiful Moments",
    template: "%s | Agaricas Cloud Kitchen",
  },
  description:
    "Discover exceptional catering experiences with Agaricas Cloud Kitchen. Explore curated food packages, plan memorable events, and enjoy effortless catering management.",
  applicationName: "Agaricas Cloud Kitchen",
  keywords: [
    "Agaricas Cloud Kitchen",
    "Online Catering",
    "Event Catering",
    "Food Packages",
    "Catering Service Bangladesh",
  ],
};

export default async function RootLayout({ children }) {
  const copyrightYear = await getCopyrightYear();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-screen">
        <GlobalMushroomBackground />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <CustomCursor />

          <main className="flex-1">
            {children}
          </main>

          <Footer year={copyrightYear} />
          <CateringAssistant />
        </div>
      </body>
    </html>
  );
}



