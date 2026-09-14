import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavbarComponent from "@/components/layouts/NavbarComponent";
import FooterComponent from "@/components/layouts/FooterComponent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:{
    template:'%s | DSRSTORE',
    default: 'DSRSTORE'
  },
  description: "DSRSTORE is an E-commerce clothes sites based in Cambodia for cambodians",
  keywords: "Clothes for men , women , kids, E-commerce, Online shops",
  openGraph:{
    title:{
      template: '%s | DSRSTORE',
      default: 'DSRSTORE'
    },
    description: "DSRSTORE is an E-commerce clothes sites based in Cambodia for cambodians",
    images: ['storeThumbnail.png']
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NavbarComponent />
        <main className="flex-1">{children}</main>
        <FooterComponent />
      </body>
    </html>
  );
}
