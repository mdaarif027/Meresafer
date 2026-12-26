import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { PageTransition } from "@/components/animations/PageTransition";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MereSafar | Discover Places. Create Memories.",
    template: "%s | MereSafar",
  },
  description:
    "Curated luxury travel across India and beyond. Explore handcrafted itineraries to Kashmir, Ladakh, Manali, Himachal, Rajasthan, Kerala, Goa, Meghalaya, and international escapes.",
  keywords: [
    "MereSafar",
    "luxury travel India",
    "Kashmir tours",
    "Ladakh bike expedition",
    "Himalayan treks",
    "Kerala backwaters",
    "Rajasthan heritage tours",
    "weekend getaways",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-ivory font-sans text-charcoal antialiased">
        <SmoothScrollProvider>
          <Header />
          <main className="min-h-screen">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
