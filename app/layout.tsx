import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import { PageEffects } from "./components/page-effects";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hossein-em.github.io"),
  title: "Hossein Emami — Product Designer",
  description: "Hossein Emami — product designer with a software-engineering background.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hossein Emami Portfolio",
    description: "Portfolio",
    url: "/",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const initializeTheme = "try{var s=localStorage.getItem('theme');if(s==='dark'||(s===null&&matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.classList.add('dark')}catch{}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600,700&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <PageEffects />
        <Script id="portfolio-analytics" strategy="afterInteractive">
          {'(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","ydkjiubmj5");'}
        </Script>
      </body>
    </html>
  );
}
