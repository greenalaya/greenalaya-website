import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothWheelScroll } from "@/components/smooth-wheel-scroll";
import { ThemeProvider } from "@/components/theme-provider";
import { rootJsonLd } from "@/lib/json-ld";
import { shareCardUrl, titleSeparator } from "@/lib/seo";
import { siteConfig, siteIcons } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.name,
    template: `%s${titleSeparator}${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: siteIcons,
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    locale: "en_NP",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: shareCardUrl(siteConfig.tagline),
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [shareCardUrl(siteConfig.tagline)],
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
      className="h-full antialiased motion-safe:scroll-smooth"
      data-scroll-behavior="smooth"
    >
      <head>
        <JsonLd data={rootJsonLd()} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#1a221d] focus:shadow-lg"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <div id="main-content" tabIndex={-1} className="flex-1 scroll-mt-24 outline-none">
            {children}
          </div>
          <SiteFooter />
          {/* On every page, a mouse wheel glides the page instead of jumping (renders nothing). */}
          <SmoothWheelScroll />
        </ThemeProvider>
      </body>
    </html>
  );
}
