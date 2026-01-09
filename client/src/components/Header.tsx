import { Search, Bell, User } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 fixed top-0 right-0 left-20 lg:left-64 bg-background/80 backdrop-blur-md border-b border-border z-30 px-6 flex items-center justify-between">
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-border rounded-lg leading-5 bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-200 sm:text-sm shadow-inner"
            placeholder="Search games..."
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-white/5">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full shadow-[0_0_5px_#bc13fe]"></span>
        </button>

        {/* User Profile */}
        {user ? (
          <div className="flex items-center gap-4 pl-4 border-l border-border/50">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-bold text-foreground font-display tracking-wide">
                {user.username}
              </span>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-24 bg-card rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-secondary" 
                    style={{ width: `${(user.experience || 0) % 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-primary font-mono">LVL {user.level || 1}</span>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center cursor-pointer hover:border-primary transition-colors overflow-hidden relative group">
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  )}
                  <div className="absolute inset-0 ring-2 ring-primary/0 group-hover:ring-primary/50 rounded-lg transition-all duration-300" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                <DropdownMenuItem className="cursor-pointer">Profile</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Settings</DropdownMenuItem>
                <DropdownMenuItem onClick={() => logout()} className="cursor-pointer text-red-500 hover:text-red-400">
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="flex items-center gap-3">
             <Link href="/login">
               <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Log In</Button>
             </Link>
             <Link href="/login">
               <Button className="bg-primary hover:bg-primary/80 text-black font-bold shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-all hover:shadow-[0_0_20px_rgba(0,243,255,0.6)]">
                 Sign Up
               </Button>
             </Link>
          </div>
        )}
      </div>
    </header>
  );
}
