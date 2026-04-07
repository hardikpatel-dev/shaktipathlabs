"use client";

import { ReactNode, useEffect } from "react";
import { ThemeProvider } from "@/lib/theme-context";
import { AuthProvider } from "@/lib/auth-context";
import { CartDrawer } from "@/components/cart-drawer";
import { Toaster } from "@/components/toaster";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { ChatWidget } from "@/components/chat-widget";

export function Providers({ children }: { children: ReactNode }) {
  // Restore theme from localStorage on mount (avoids FOUC via suppressHydrationWarning on <html>)
  useEffect(() => {
    const stored = localStorage.getItem("shakti-theme");
    if (stored) document.documentElement.setAttribute("data-theme", stored);
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        {children}
        <CartDrawer />
        <MobileActionBar />
        <ChatWidget />
        <Toaster />
      </AuthProvider>
    </ThemeProvider>
  );
}
