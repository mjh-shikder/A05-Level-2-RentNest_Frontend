import type { Metadata } from "next";
import {Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import RouteAwareFooter from "@/components/shared/RouteAwareFooter";
import ThemeProvider from "@/components/shared/ThemeProvider";
import { Suspense } from "react";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});


export const metadata: Metadata = {
  title: "Rent Nest",
  description: "Property Renter Services",
  openGraph: {
    title: "Rent Nest",
    description: "Property Renter Services",
    images: [
      {
        url: "https://github.com/mjh-shikder/Next-Portfolio-mjh/blob/master-branch/public/images/rentnest-1.png?raw=true",
        width: 1200,
        height: 630,
        alt: "Rent Nest website preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rent Nest",
    description: "Property Renter Services",
    images: [
      "https://github.com/mjh-shikder/Next-Portfolio-mjh/blob/master-branch/public/images/rentnest-1.png?raw=true",
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="h-16 border-b border-white/30 bg-white/10 backdrop-blur-xl"
              />
            }
          >
            <Navbar />
          </Suspense>
          {children}
          <Suspense fallback={null}>
            <RouteAwareFooter>
              <Footer />
            </RouteAwareFooter>
          </Suspense>
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
