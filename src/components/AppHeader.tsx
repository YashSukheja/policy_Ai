import { Search, Bell } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

export function AppHeader() {
  return (
    <header className="h-14 flex items-center justify-between border-b border-border bg-card px-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search policies, schemes, SDG goals..."
            className="h-9 w-72 rounded-lg bg-muted pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/30 transition"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <button className="relative p-2 rounded-lg hover:bg-muted transition">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-secondary" />
        </button>
        <Link to="/profile">
          <Avatar className="h-8 w-8 border-2 border-primary/20 hover:border-primary transition-colors cursor-pointer">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">RS</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}

