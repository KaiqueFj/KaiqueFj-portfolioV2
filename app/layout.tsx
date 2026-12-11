import type { Metadata } from "next";

import { SiteFooter, SiteHeader } from "./_components/UI/SiteShell";
import "./_styles/globals.css";
import { pageMetadata, site } from "./data/site";

const homeTitle = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  ...pageMetadata(homeTitle, site.description, "/"),
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: "%s | Kaique Ferraz" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="text-primary" id="top">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
