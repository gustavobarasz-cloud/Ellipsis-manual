"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  Feather,
  Lock,
  Menu,
  Moon,
  Search,
  Shield,
  Sparkles,
  Sun,
  Unlock,
  X,
} from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { useReadAloud } from "../../context/ReadAloudContext";
import CommandPalette from "./CommandPalette";
import PasscodeModal from "./PasscodeModal";
import RungFocusDrawer from "./RungFocusDrawer";
import { ReadAloudPlayer } from "../shared/ReadAloudPlayer";

const NAV_ITEMS = [
  { href: "/", label: "Atlas", match: (p) => p === "/" },
  {
    href: "/study-plan",
    label: "Study Plan",
    match: (p) => p.startsWith("/study-plan"),
  },
  { href: "/dojo", label: "Belts", match: (p) => p.startsWith("/dojo") },
  {
    href: "/sanctuary",
    label: "Sanctuary",
    match: (p) => p.startsWith("/sanctuary"),
  },
  {
    href: "/mentalism",
    label: "Mentalism",
    match: (p) => p === "/mentalism" || p.startsWith("/mentalism/forge"),
    subItems: [
      { href: "/mentalism", label: "Mentalist Curriculum" },
      {
        href: "/mentalism/forge",
        label: "Mentalist Engine",
        chips: [
          { href: "/mentalism/forge?tab=math", label: "Mental Math" },
          { href: "/mentalism/forge?tab=memory", label: "Memory Palace" },
          { href: "/mentalism/forge?tab=bridge", label: "PAO × Math Bridge" },
          { href: "/mentalism/forge?tab=boss", label: "Boss Gauntlet" },
        ],
      },
    ],
  },
  {
    href: "/mentalism/power-studio",
    label: "Power Studio",
    match: (p) =>
      p.startsWith("/mentalism/power-studio") ||
      p.startsWith("/mentalism/salon"),
    subItems: [
      { href: "/mentalism/power-studio", label: "Power Studio Curriculum" },
      { href: "/mentalism/salon", label: "Nine-Room Salon" },
    ],
  },
  {
    href: "/glossary",
    label: "Glossary",
    match: (p) => p.startsWith("/glossary"),
  },
];

export default function AppShell({ children }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    theme,
    toggleTheme,
    authenticated,
    syncStatus,
    personalState,
    setCommandOpen,
    setPasscodeModalOpen,
    openRungFocus,
  } = useWorkstation();
  const { activeSession } = useReadAloud();

  const pinnedSeed = personalState?.pinnedSeed;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <header className="no-print sticky top-0 z-30 h-14 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2.5 px-4 sm:px-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden shrink-0 rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-900/10 bg-slate-900 text-white font-mono text-xs font-bold tracking-tight dark:bg-slate-100 dark:text-slate-900">
                BI
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-tight whitespace-nowrap text-slate-900 dark:text-slate-100">
                  Behavioral Atlas
                </div>
                <div className="hidden xl:block whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Belts · Sanctuary · Mentalism · Power Studio
                </div>
              </div>
            </Link>
          </div>

          {/* Primary Wing Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 shrink-0" aria-label="Main wings">
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "text-slate-950 dark:text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-2.5 -bottom-[9px] h-[2px] rounded-full bg-blue-600 dark:bg-blue-400" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
              title="Search across all wings (⌘K or /)"
            >
              <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden sm:inline rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-400 dark:border-slate-700 dark:bg-slate-950">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() =>
                openRungFocus(
                  pinnedSeed || { belt: "white", weekId: "W1", partIndex: 0, rungIndex: 0 }
                )
              }
              className="flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/80 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100/80 dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300"
              title="Open 9-Rung Contemplation Studio"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">9-Rung Focus</span>
              {authenticated && pinnedSeed && (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setPasscodeModalOpen(true)}
              className={`flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition ${
                authenticated
                  ? "border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100 dark:border-teal-800/60 dark:bg-teal-950/60 dark:text-teal-300"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
              title="Personal notes & cloud sync passcode"
            >
              {authenticated ? (
                <>
                  <Unlock className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">
                    {syncStatus === "saving" ? "Saving..." : "Personal"}
                  </span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="hidden sm:inline">Read-Only</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              title={theme === "dark" ? "Switch to Daylight mode" : "Switch to Evening mode"}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Layered Drawer Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-h-[calc(100vh-3.5rem)] overflow-y-auto border-b border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg dark:border-slate-800 dark:bg-slate-950">
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname);
              return (
                <div key={item.href} className="space-y-1">
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm font-semibold ${
                      active
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.subItems && (
                    <div className="ml-3 border-l border-slate-200 pl-3 space-y-1 pb-1 dark:border-slate-800">
                      {item.subItems.map((sub) => (
                        <div key={sub.href} className="space-y-1">
                          <Link
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                              pathname === sub.href
                                ? "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
                            }`}
                          >
                            {sub.label}
                          </Link>
                          {sub.chips && (
                            <div className="flex flex-wrap gap-1.5 px-2.5 pb-1">
                              {sub.chips.map((chip) => (
                                <Link
                                  key={chip.href}
                                  href={chip.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:border-violet-300 hover:text-violet-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                                >
                                  {chip.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </header>

      <main className={`flex-1 min-w-0 ${activeSession ? "pb-32 sm:pb-24" : ""}`}>
        {children}
      </main>

      <CommandPalette />
      <PasscodeModal />
      <RungFocusDrawer />
      <ReadAloudPlayer />
    </div>
  );
}
