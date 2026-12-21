"use client";

import { useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  BookOpen,
  Building2,
  ClipboardList,
  FileText,
  Home,
  Library,
  LogOut,
  Shield,
  UserRound,
  Users,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { Button } from "@/components/ui/button";
import { clearClientPrototype } from "@/lib/prototype/client-session";
import { sampleEmployee } from "@/lib/prototype/data";
import { useRouter } from "@/i18n/navigation";
import { cn } from "cn";

function subscribe() {
  return () => undefined;
}

function useIsClient() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

const portalItems = [
  { href: "/", key: "home", icon: Home },
  { href: "/companies", key: "companies", icon: Building2 },
  { href: "/department", key: "department", icon: Users },
  { href: "/journey", key: "onboarding", icon: ClipboardList },
  { href: "/guides", key: "guides", icon: BookOpen },
  { href: "/policies", key: "policies", icon: FileText },
  { href: "/resources", key: "resources", icon: Library },
  { href: "/profile", key: "profile", icon: UserRound },
] as const;

export function AppSidebar({
  variant,
}: {
  variant: "portal" | "admin";
}) {
  const t = useTranslations(variant === "admin" ? "AdminNav" : "Nav");
  const common = useTranslations("Common");
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const mounted = useIsClient();
  const name =
    locale === "ar" ? sampleEmployee.fullNameAr : sampleEmployee.fullNameEn;

  function handleSignOut() {
    clearClientPrototype();
    router.replace("/login");
  }

  const adminItems = [
    { href: "/admin", key: "dashboard" },
    { href: "/admin/employees", key: "employees" },
    { href: "/admin/imports", key: "imports" },
    { href: "/admin/companies", key: "companies" },
    { href: "/admin/departments", key: "departments" },
    { href: "/admin/org", key: "org" },
    { href: "/admin/onboarding", key: "onboarding" },
    { href: "/admin/guides", key: "guides" },
    { href: "/admin/policies", key: "policies" },
    { href: "/admin/resources", key: "resources" },
    { href: "/admin/announcements", key: "announcements" },
    { href: "/admin/permissions", key: "permissions" },
    { href: "/admin/audit", key: "audit" },
    { href: "/admin/settings", key: "settings" },
  ] as const;

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col overflow-hidden border-e border-sidebar-border bg-sidebar">
      <div className="flex shrink-0 items-center justify-between px-4 py-3">
        <Logo />
      </div>
      <nav
        className={cn(
          "min-h-0 flex-1 overflow-hidden px-3 py-1.5",
          variant === "admin" ? "space-y-0" : "space-y-0.5",
        )}
      >
        <p className="px-2 pb-1.5 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
          {variant === "admin" ? t("dashboard") : t("workspace")}
        </p>
        {variant === "portal"
          ? portalItems.map((item) => {
              const Icon = item.icon;
              const active =
                mounted &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/70 hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  {t(item.key)}
                </Link>
              );
            })
          : adminItems.map((item) => {
              const active =
                mounted &&
                (item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center rounded-lg px-2.5 py-1 text-sm transition-colors",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/70 hover:text-foreground",
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
      </nav>
      <div className="shrink-0 space-y-2 border-t border-sidebar-border p-3">
        <LanguageSwitcher className="w-full justify-center" />
        <div className="rounded-lg border border-border bg-card px-3 py-2">
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">
            {sampleEmployee.employeeId}
          </p>
        </div>
        <div className="flex gap-2">
          {variant === "portal" ? (
            <Button asChild variant="outline" size="sm" className="flex-1">
              <Link href="/admin">
                <Shield className="size-3.5" />
                {common("openAdmin")}
              </Link>
            </Button>
          ) : (
            <Button asChild variant="outline" size="sm" className="flex-1">
              <Link href="/">{common("openPortal")}</Link>
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={common("signOut")}
            onClick={handleSignOut}
          >
            <LogOut className="size-4" />
          </Button>
        </div>
      </div>
    </aside>
  );
}
