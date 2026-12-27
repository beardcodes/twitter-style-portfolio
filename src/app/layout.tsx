import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeCord } from "@/components/theme-cord";
import { OG_IMAGE } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Zakarya El Quaroui - full-stack engineer";
const description =
  "Zakarya El Quaroui is an indie developer in Malaysia building KitaPhone and BankConvert. Projects, homelab notes and writing on shipping small SaaS products.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zakaryaelq.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Zakarya El Quaroui",
    title,
    description,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", creator: "@elquaraoui" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeCord />
        {children}
      </body>
    </html>
  );
}
