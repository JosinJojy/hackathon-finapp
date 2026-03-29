"use client";

import { usePathname } from "next/navigation";
import { format } from "date-fns";

export function TopBar() {
  const pathname = usePathname();

  const getPageTitle = () => {
    switch (pathname) {
      case "/dashboard":
        return "Overview";
      case "/health-score":
        return "Financial Health";
      case "/fire-planner":
        return "FIRE Projections";
      case "/ai-mentor":
        return "Mentor Session";
      default:
        return "Dashboard";
    }
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-6 backdrop-blur-xl">
      <div className="flex w-full items-center justify-between">
        <div>
          <h1 className="text-lg font-medium text-foreground">
            {getPageTitle()}
          </h1>
        </div>
        <div className="text-sm text-muted-foreground mr-4">
          {format(new Date(), "MMMM d, yyyy")}
        </div>
      </div>
    </header>
  );
}
