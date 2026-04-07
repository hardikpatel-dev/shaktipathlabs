"use client";

/**
 * AppChrome — wraps page children with header + footer.
 *
 * On auth routes (/login, /signup) we hide the SiteFooter so the
 * full-bleed split-screen auth experience covers the entire viewport
 * with no awkward white space below the red panel.
 */

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const AUTH_ROUTES = ["/login", "/signup"];

export function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuth = AUTH_ROUTES.some((p) => pathname.startsWith(p));

  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      {!isAuth && <SiteFooter />}
    </>
  );
}
