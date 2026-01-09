import { Link, useLocation } from "wouter";
import { Gamepad2, Flame, Grid2X2, Settings, Trophy, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Flame, label: "Trending", href: "/trending" },
  { icon: Grid2X2, label: "Categories", href: "/categories" },
  { icon: Trophy, label: "Leaderboard", href: "/leaderboard" },
  { icon: Gamepad2, label: "New Games", href: "/new" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-20 lg:w-64 h-screen fixed left-0 top-0 bg-card border-r border-border z-40 flex flex-col transition-all duration-300">
      <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-border/50">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.4)]">
          <Gamepad2 className="w-6 h-6 text-black" />
        </div>
        <span className="hidden lg:block ml-3 font-display font-bold text-xl text-foreground tracking-widest">
          VORTEX
        </span>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center px-3 py-3 rounded-lg cursor-pointer transition-all duration-200 group relative overflow-hidden",
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_rgba(0,243,255,0.1)]"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 w-1 h-full bg-primary shadow-[0_0_10px_#00f3ff]" />
                )}
                <item.icon
                  className={cn(
                    "w-6 h-6 shrink-0 transition-transform duration-300 group-hover:scale-110",
                    isActive && "text-primary drop-shadow-[0_0_5px_rgba(0,243,255,0.5)]"
                  )}
                />
                <span className="hidden lg:block ml-3 font-medium tracking-wide">
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="bg-gradient-to-br from-secondary/20 to-purple-900/20 border border-secondary/30 rounded-xl p-4 hidden lg:block relative overflow-hidden group">
          <div className="absolute inset-0 bg-secondary/10 blur-xl group-hover:bg-secondary/20 transition-all duration-500" />
          <h4 className="font-display text-sm text-secondary relative z-10 mb-1">PRO Membership</h4>
          <p className="text-xs text-muted-foreground relative z-10 mb-3">Unlock exclusive games & no ads.</p>
          <button className="w-full py-2 bg-secondary text-white text-xs font-bold uppercase rounded relative z-10 hover:shadow-[0_0_15px_#bc13fe] transition-shadow duration-300">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}
