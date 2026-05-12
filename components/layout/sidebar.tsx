"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  BarChart3,
  Users,
  Sparkles,
  Film,
  Lightbulb,
  MessageSquare,
  ImageIcon,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/ideation", label: "Ideation", icon: Sparkles },
  { href: "/captions", label: "Captions", icon: MessageSquare },
  { href: "/reels", label: "Reels", icon: Film },
  { href: "/carousels", label: "Carousels", icon: ImageIcon },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/competitors-ig", label: "Competitors", icon: Users },
  { href: "/inspiration", label: "Inspiration", icon: Lightbulb },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-card border border-border"
        onClick={() => setOpen(!open)}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setOpen(false)} />
      )}

      <aside className={cn(
        "fixed md:static inset-y-0 left-0 z-40 w-64 border-r border-border bg-card flex flex-col transition-transform duration-200",
        open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-semibold" style={{ color: "#ff7bb6" }}>wonkie</span>
            <span className="text-lg font-semibold">studio</span>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">@geneviachin</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive ? "text-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
                style={isActive ? { backgroundColor: "#ff7bb620", color: "#ff7bb6" } : {}}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border space-y-1">
          <Link
            href="/settings"
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              pathname === "/settings" ? "text-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
            style={pathname === "/settings" ? { backgroundColor: "#ff7bb620", color: "#ff7bb6" } : {}}
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
          <p className="text-xs text-muted-foreground px-3 pt-1">🍦 Building Wonkie Wonderland</p>
        </div>
      </aside>
    </>
  );
}
