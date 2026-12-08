import { BookOpenText, House, Info, Wifi, WifiOff } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { useOfflineStatus } from "@/hooks/use-offline-status";

const navigation = [
  { to: "/", label: "Home", Icon: House },
  { to: "/subjects", label: "Subjects", Icon: BookOpenText },
  { to: "/about", label: "About", Icon: Info },
] as const;

export function StudyShell({ children }: { children: ReactNode }) {
  const isOnline = useOfflineStatus();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const activeSection = pathname === "/about" ? "/about" : pathname.startsWith("/subjects") || pathname.startsWith("/study") ? "/subjects" : "/";

  return (
    <div className="min-h-screen bg-background pb-24 text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex min-h-16 w-full max-w-5xl items-center justify-between gap-3 px-4 md:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="brand-mark" aria-hidden="true">C</span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold text-foreground">CDIH JAMB Study</span>
              <span className="block truncate text-xs text-muted-foreground">JAMB Success Campus</span>
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground" aria-live="polite">
            {isOnline ? <Wifi className="size-3.5 text-success" /> : <WifiOff className="size-3.5 text-destructive" />}
            <span>{isOnline ? "Online" : "Offline"}</span>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 pb-8 pt-6 md:px-8 md:pt-9">{children}</main>
      <nav aria-label="Main navigation" className="app-bottom-nav fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <div className="mx-auto grid min-h-16 w-full max-w-5xl grid-cols-3 px-4 md:px-8">
          {navigation.map(({ to, label, Icon }) => {
            const active = activeSection === to;
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Icon className="size-5" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}