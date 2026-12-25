import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { LandingNav } from "./landing-nav";
import { LandingFooter } from "./landing-footer";
import { SiteProvider } from "./site-provider";
import "./site.css";

export function SiteShell({
  children,
  docs = false,
  builder = false,
}: {
  children: ReactNode;
  docs?: boolean;
  builder?: boolean;
}) {
  return (
    <div className={`forge ${GeistSans.variable} ${GeistMono.variable}`}>
      <SiteProvider>
        <LandingNav docs={docs} builder={builder} />
        {children}
        {!builder && <LandingFooter docs={docs} />}
      </SiteProvider>
    </div>
  );
}
