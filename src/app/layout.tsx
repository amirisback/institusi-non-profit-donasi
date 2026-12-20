import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getCurrentLocale, getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo, generateOrganizationJsonLd } from "@/lib/seo";
import { ThemeProvider } from "./providers";
import { SiteHeader } from "./_components/site-header";
import { SiteFooter } from "./_components/site-footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();

  return {
    ...generatePageSeo({
      title: dict.metadata.title,
      description: dict.metadata.description,
      locale,
    }),
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: dict.common.appName,
    },
    formatDetection: {
      telephone: false,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#065f46" },
    { media: "(prefers-color-scheme: dark)", color: "#090e0c" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getCurrentLocale();
  const { dict } = await getCurrentDictionary();
  const organizationJsonLd = generateOrganizationJsonLd();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* JSON-LD Structured Data — Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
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
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {dict.common.skipToContent}
          </a>
          <SiteHeader
            appName={dict.common.appName}
            shortName={dict.common.shortName}
            navLabels={{
              home: dict.nav.home,
              profile: dict.nav.profile,
              donate: dict.nav.donate,
              transparency: dict.nav.transparency,
              announcements: dict.nav.announcements,
              registration: dict.nav.registration,
              menu: dict.nav.menu,
              close: dict.common.close,
            }}
          />
          <div id="main-content" className="flex flex-1 flex-col">
            {children}
          </div>
          <SiteFooter
            appName={dict.common.appName}
            tagline={dict.footer.tagline}
            copyright={dict.footer.copyright.replace(
              "{year}",
              String(new Date().getFullYear())
            )}
            navLabels={{
              home: dict.nav.home,
              profile: dict.nav.profile,
              donate: dict.nav.donate,
              transparency: dict.nav.transparency,
              announcements: dict.nav.announcements,
              registration: dict.nav.registration,
            }}
            sectionLabels={{
              navigation: dict.footer.navigation,
              legality: dict.footer.legality,
              secretariat: dict.footer.secretariat,
              auditNote: dict.footer.auditNote,
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
