import React from "react";
import { Link, useLocation } from "wouter";
import { TopNav } from "./TopNav";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, 
  Calendar, 
  Heart, 
  Car, 
  Wallet, 
  Ticket, 
  Star, 
  UserPlus, 
  Bell, 
  HelpCircle, 
  User, 
  Settings, 
  LogOut,
  BadgeCheck
} from "lucide-react";

const SIDEBAR_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/bookings", label: "My Bookings", icon: Calendar },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "#", label: "My Drive", icon: Car },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/coupons", label: "Coupons", icon: Ticket },
  { href: "/reviews", label: "Reviews", icon: Star },
  { href: "/referrals", label: "Referrals", icon: UserPlus },
  { href: "/notifications", label: "Notifications", icon: Bell, badge: "5" },
  { href: "/support", label: "Support", icon: HelpCircle },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function LeftSidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-[280px] flex-shrink-0 bg-white border-r border-border min-h-[calc(100dvh-80px)] flex flex-col py-6">
      {/* User Profile Summary */}
      <div className="px-6 flex flex-col items-center text-center mb-8">
        <div className="relative mb-4">
          <Avatar className="w-24 h-24 border-4 border-white shadow-md">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=c0aede" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex items-center gap-1 justify-center mb-1">
          <h3 className="font-serif font-bold text-xl text-foreground">John Doe</h3>
          <BadgeCheck className="w-5 h-5 text-blue-500 fill-blue-500/20" />
        </div>
        <p className="text-sm text-muted-foreground mb-1">+91 98765 43210</p>
        <p className="text-sm text-muted-foreground">johndoe@example.com</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 flex flex-col gap-1">
        {SIDEBAR_LINKS.map((link) => {
          const isActive = location === link.href;
          const Icon = link.icon;
          
          return (
            <Link 
              key={link.label} 
              href={link.href}
              className={cn(
                "flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all group",
                isActive 
                  ? "bg-primary/10 text-primary border-l-4 border-primary" 
                  : "text-foreground/80 hover:bg-muted border-l-4 border-transparent hover:text-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                {link.label}
              </div>
              {link.badge && (
                <Badge variant={isActive ? "default" : "destructive"} className={cn("rounded-full px-2 py-0 text-[10px] h-5")}>
                  {link.badge}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-4 mt-8">
        <Link 
          href="/login"
          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors border-l-4 border-transparent"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </Link>
      </div>
    </aside>
  );
}

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <TopNav />
      <div className="flex flex-1 container mx-auto">
        <LeftSidebar />
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}