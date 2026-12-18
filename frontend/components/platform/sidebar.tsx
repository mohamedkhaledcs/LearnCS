"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/utils";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  LogOut,
  Map,
  Settings,
  Trophy,
  User,
  CreditCard,
  Compass,
  Shield,
  HelpCircle,
  Languages,
  FolderGit2,
  RefreshCw,
  Menu,
  X
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import { AiMentorLogo } from "@/components/ai/ai-mentor-logo";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { language, setLanguage, t } = useI18n();
  const isAr = language === "ar";

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("learncs_sidebar_collapsed");
    if (saved === "true") {
      setIsCollapsed(true);
    }
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const { logout, user } = useAuth();
  const isAdminPortalAllowed = user?.roles?.some(
    (r) => r === "Admin" || r === "SuperAdmin" || r === "ContentManager"
  );
  const isAdminOrOwner = user?.roles?.some((r) => r === "Admin" || r === "SuperAdmin");
  const adminPortalHref = isAdminOrOwner ? "/admin" : "/admin/curriculum";

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("learncs_sidebar_collapsed", String(next));
      return next;
    });
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    router.push("/");
  };

  const navGroups = [
    {
      label: isAr ? "التعلم والاستكشاف" : "Learn & Explore",
      items: [
        { name: t.nav.home, href: "/dashboard", icon: Home },
        { name: t.nav.learningPath, href: "/roadmap", icon: Map },
        { name: t.nav.revision, href: t.nav.revision, icon: RefreshCw },
        { name: t.nav.projects, href: t.nav.projects, icon: FolderGit2 },
        { name: t.nav.aiMentor, href: "/ai", icon: AiMentorLogo }
      ]
    },
    {
      label: isAr ? "المسار والإنجاز" : "Growth & Evidence",
      items: [
        { name: t.nav.careerTracks, href: "/career", icon: Compass },
        { name: t.nav.achievements, href: "/achievements", icon: Trophy },
        { name: t.nav.profile, href: "/profile", icon: User },
        { name: t.nav.plans, href: "/plans", icon: CreditCard },
        { name: t.nav.help, href: "/help", icon: HelpCircle },
        ...(isAdminPortalAllowed ? [{ name: t.nav.adminPortal, href: adminPortalHref, icon: Shield }] : [])
      ]
    }
  ];

  // Fix exact label keys inside learn group cleanly
  navGroups[0].items = [
    { name: t.nav.home, href: "/dashboard", icon: Home },
    { name: t.nav.learningPath, href: "/roadmap", icon: Map },
    { name: t.nav.revision, href: "/revision", icon: RefreshCw },
    { name: t.nav.projects, href: "/projects", icon: FolderGit2 },
    { name: t.nav.aiMentor, href: "/ai", icon: AiMentorLogo }
  ];

  const isRouteActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname === href || pathname?.startsWith(`${href}/`);

  const allItems = navGroups.flatMap((g) => g.items);
  const currentTitle = allItems.find((i) => isRouteActive(i.href))?.name || "LearnCS";

  const renderNavBody = (collapsed: boolean) => (
    <div className="flex flex-col h-full min-h-0 overflow-hidden">
      {/* Top Brand Header */}
      <div className="shrink-0 p-4 md:px-5 md:pt-5 md:pb-3.5 border-b border-white/[0.06]">
        <div className={cn("flex items-center", collapsed ? "justify-center" : "justify-between")}>
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 text-base font-bold text-white hover:text-zinc-200 transition-colors tracking-tight"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 border border-white/10 font-mono text-xs text-indigo-400">
              &lt;/&gt;
            </span>
            {!collapsed && <span className="text-white">LearnCS</span>}
          </Link>

          <button
            type="button"
            onClick={toggleCollapse}
            className="hidden md:inline-flex bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-all hover:border-indigo-500/30"
            title={collapsed ? (isAr ? "توسيع القائمة" : "Expand Sidebar") : isAr ? "طي القائمة" : "Collapse Sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            ) : (
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="md:hidden p-1.5 rounded-lg bg-white/5 border border-white/10 text-neutral-300"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Middle Navigation (Mouse wheel + Mobile Touch friendly) */}
      <div
        data-lenis-prevent
        className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y px-3 py-3 pb-6 space-y-4 [scrollbar-width:thin] [scrollbar-color:rgba(129,140,248,0.55)_rgba(255,255,255,0.03)]"
      >
        <nav className="space-y-4">
          {navGroups.map((group) => (
            <div key={group.label} className="space-y-1">
              {!collapsed && (
                <div className="px-3 text-[10px] font-semibold uppercase tracking-widest text-neutral-500">
                  {group.label}
                </div>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={collapsed ? item.name : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-lg text-sm font-medium transition-colors group",
                        collapsed ? "justify-center p-2.5" : "px-3 py-2",
                        active
                          ? "bg-white/[0.08] text-white border border-white/[0.1]"
                          : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100 border border-transparent"
                      )}
                    >
                      <item.icon
                        className={cn(
                          "w-4 h-4 shrink-0 transition-colors",
                          active ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-300"
                        )}
                      />
                      {!collapsed && <span className="whitespace-nowrap truncate">{item.name}</span>}
                      {active && !collapsed && (
                        <span className="ms-auto h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Actions */}
      <div className="shrink-0 p-3 pb-5 md:pb-3.5 border-t border-white/10 space-y-0.5 bg-neutral-950/85 backdrop-blur-md">
        {!collapsed && user && (
          <div className="mb-1.5 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-xs font-bold text-indigo-300 shrink-0">
              {(user.displayName || user.username || "L").slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user.displayName || user.username}</p>
              <p className="text-[10px] text-neutral-400 truncate">{user.roles?.[0] || "Learner"}</p>
            </div>
          </div>
        )}

        <Link
          href="/settings"
          title={collapsed ? t.nav.settings : undefined}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg text-sm font-medium text-neutral-400 hover:bg-white/5 hover:text-white transition-all border border-transparent group",
            collapsed ? "justify-center p-2" : "px-3 py-1.5",
            pathname === "/settings" ? "bg-indigo-600/15 text-indigo-300 border-indigo-500/30" : ""
          )}
        >
          <Settings className={cn("w-4 h-4 shrink-0", pathname === "/settings" ? "text-indigo-300" : "text-neutral-500 group-hover:text-neutral-300")} />
          {!collapsed && <span className="whitespace-nowrap">{t.nav.settings}</span>}
        </Link>

        <button
          type="button"
          onClick={toggleLanguage}
          title={collapsed ? (language === "en" ? "Switch to Arabic [L]" : "Switch to English [L]") : undefined}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg text-sm font-medium text-neutral-300 hover:bg-white/5 hover:text-white transition-all border border-transparent group",
            collapsed ? "justify-center p-2" : "px-3 py-1.5"
          )}
        >
          <Languages className="w-4 h-4 shrink-0 text-indigo-400" />
          {!collapsed && (
            <div className="flex items-center justify-between w-full">
              <span className="whitespace-nowrap font-sans">{language === "en" ? "العربية" : "English"}</span>
              <kbd className="px-1.5 py-0.5 text-[10px] bg-white/10 rounded font-mono text-neutral-400 border border-white/10">L</kbd>
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={handleLogout}
          title={collapsed ? t.nav.logout : undefined}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg text-sm font-medium text-red-400/85 hover:bg-red-500/10 hover:text-red-300 transition-all border border-transparent",
            collapsed ? "justify-center p-2" : "px-3 py-1.5"
          )}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span className="whitespace-nowrap">{t.nav.logout}</span>}
        </button>
      </div>
    </div>
  );

  if (!mounted) {
    return (
      <aside className="hidden md:flex md:w-64 flex-shrink-0 border-e border-white/10 bg-neutral-950/80 backdrop-blur-xl" />
    );
  }

  return (
    <>
      {/* Mobile Sticky Glass Top Bar */}
      <header className="md:hidden sticky top-0 z-40 flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-neutral-950/90 backdrop-blur-xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link href="/dashboard" className="text-base font-black text-white tracking-tight shrink-0">
            LearnCS
          </Link>
          <span className="text-xs text-neutral-400 truncate border-s border-white/15 ps-2">
            {currentTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={toggleLanguage}
          className="px-2.5 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-xs font-semibold text-indigo-300 shrink-0"
        >
          {language === "en" ? "AR" : "EN"}
        </button>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            data-lenis-prevent
            className="relative z-10 w-72 max-w-[85vw] h-[100dvh] flex flex-col overflow-hidden border-e border-white/10 bg-neutral-950 shadow-2xl"
          >
            {renderNavBody(false)}
          </aside>
        </div>
      )}

      {/* Desktop Sticky Glass Sidebar */}
      <aside
        data-lenis-prevent
        className={cn(
          "hidden md:flex flex-col flex-shrink-0 sticky top-0 h-screen max-h-screen overflow-hidden border-e border-white/10 bg-neutral-950/90 backdrop-blur-xl transition-all duration-300 z-30",
          isCollapsed ? "w-20" : "w-64"
        )}
      >
        {renderNavBody(isCollapsed)}
      </aside>
    </>
  );
}
