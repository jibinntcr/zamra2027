import type { Metadata, Viewport } from "next";
import {
  Inter,
  Noto_Sans_Malayalam,
  Playfair_Display,
  Plus_Jakarta_Sans
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { ZamraInitialLoader } from "@/components/ZamraInitialLoader";
import { ZamraChatWidget } from "@/components/chat/ZamraChatWidget";
import { ZAMRA_BRAND } from "@/data/zamra-data";
import { homeMetadata, homeTitle, siteUrl } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta"
});

const malayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
  variable: "--font-malayalam"
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#121212"
};

export const metadata: Metadata = {
  ...homeMetadata,
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${ZAMRA_BRAND.name}`
  },
  alternates: null,
  robots: { index: true, follow: true },
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${playfair.variable} ${jakarta.variable} ${malayalam.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('zamra-theme');if(t==='dark'){document.documentElement.classList.add('dark');}var ua=navigator.userAgent||'';var isBot=/Googlebot|bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Lighthouse|Chrome-Lighthouse|PTST|PageSpeed/i.test(ua);if(isBot){document.documentElement.classList.add('zamra-skip-loader');}}catch(e){}})();`
          }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-zamra-gold focus:text-[#121212] focus:font-semibold"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <ZamraInitialLoader />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileBottomNav />
          <ZamraChatWidget />
        </MotionProvider>
      </body>
    </html>
  );
}
