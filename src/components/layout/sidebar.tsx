"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Moon,
  Sun,
  LayoutDashboard,
  HeartPulse,
  Flame,
  BrainCircuit,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Health Score", href: "/health-score", icon: HeartPulse },
  { name: "FIRE Planner", href: "/fire-planner", icon: Flame },
  { name: "AI Mentor", href: "/ai-mentor", icon: BrainCircuit },
];

export function Sidebar() {
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();

  if (pathname === "/onboarding") return null;

  return (
    <div className="hidden border-r bg-card/50 backdrop-blur-xl md:block md:w-64 flex-col justify-between h-full relative z-20">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="font-heading text-2xl tracking-tighter">Aura</span>
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-6">
          <nav className="grid items-start px-4 text-sm font-medium gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all text-muted-foreground hover:text-primary hover:bg-muted/50",
                  pathname === item.href
                    ? "bg-primary/10 text-primary font-medium emerald-pulse"
                    : "",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4 border-t">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="w-full flex justify-start px-3 gap-3 text-muted-foreground hover:text-foreground"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="font-medium text-sm">Theme Toggle</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
