import React, { useState, useEffect } from "react";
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
  BadgeCheck,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { useAuth } from "@/context/AuthContext";

const SIDEBAR_LINKS = [
  { href: "/dashboard",      label: "Dashboard",     icon: LayoutDashboard },
  { href: "/bookings",       label: "My Bookings",   icon: Calendar },
  { href: "/wishlist",       label: "Wishlist",      icon: Heart },
  { href: "/my-drive",       label: "My Drive",      icon: Car },
  { href: "/wallet",         label: "Wallet",        icon: Wallet },
  { href: "/coupons",        label: "Coupons",       icon: Ticket },
  { href: "/reviews",        label: "Reviews",       icon: Star },
  { href: "/referrals",      label: "Referrals",     icon: UserPlus },
  { href: "/notifications",  label: "Notifications", icon: Bell, badgeKey: "notif" as const },
  { href: "/support",        label: "Support",       icon: HelpCircle },
  { href: "/profile",        label: "Profile",       icon: User },
  { href: "/settings",       label: "Settings",      icon: Settings },
];

function SidebarContent({ onLinkClick }: { onLinkClick?: () => void }) {
  const [location, navigate] = useLocation();
  const { profile, unreadNotifications } = useDashboard();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onLinkClick?.();
    navigate("/login");
  };

  const displayName = user?.name ?? profile.name;
  const displayEmail = user?.email ?? profile.email;
  const displayPhone = user?.phone ?? profile.phone;

  return (
    <div className="flex flex-col h-full">
      {/* User Profile Summary */}
      <Link href="/profile" onClick={onLinkClick}
        className="px-5 py-6 flex flex-col items-center text-center border-b border-border hover:bg-muted/40 transition-colors shrink-0">
        <div className="relative mb-3">
          <Avatar className="w-20 h-20 border-4 border-white shadow-md">
            <AvatarImage src={profile.avatar} />
            <AvatarFallback>{profile.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
        </div>
        <div className="flex items-center gap-1 justify-center mb-0.5">
          <h3 className="font-serif font-bold text-base text-foreground">{displayName}</h3>
          <BadgeCheck className="w-4 h-4 text-blue-500 fill-blue-500/20 shrink-0" />
        </div>
        <p className="text-xs text-muted-foreground">{displayPhone}</p>
        <p className="text-xs text-muted-foreground truncate max-w-full">{displayEmail}</p>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-0.5">
        {SIDEBAR_LINKS.map((link) => {
          const isActive = location === link.href || (link.href !== "/dashboard" && location.startsWith(link.href));
          const Icon = link.icon;
          const badge = link.badgeKey === "notif" && unreadNotifications > 0
            ? String(unreadNotifications)
            : undefined;

          return (
            <Link
              key={link.label}
              href={link.href}
              onClick={onLinkClick}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:bg-muted hover:text-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn(
                  "w-4.5 h-4.5 shrink-0",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                )} />
                {link.label}
              </div>
              {badge ? (
                <Badge variant="destructive" className="rounded-full px-1.5 py-0 text-[10px] h-4 min-w-[16px] flex items-center justify-center">
                  {badge}
                </Badge>
              ) : isActive ? (
                <ChevronRight className="w-3.5 h-3.5 text-primary/50" />
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-3 border-t border-border">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
}

export function LeftSidebar() {
  return (
    <aside className="w-[260px] flex-shrink-0 bg-white border-r border-border min-h-[calc(100dvh-58px)] hidden lg:flex flex-col">
      <SidebarContent />
    </aside>
  );
}

export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      {/* Drawer panel */}
      <div
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-[280px] bg-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
          <Link href="/dashboard" onClick={onClose} className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-black text-xs">L</span>
            </div>
            <span className="font-serif font-bold text-foreground">Luxora</span>
          </Link>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <SidebarContent onLinkClick={onClose} />
        </div>
      </div>
    </>
  );
}

/** Sticky dashboard top-bar visible only on mobile/tablet (below lg).
 *  Shows the sidebar hamburger toggle and the current page name. */
function DashboardMobileBar({ onOpenDrawer }: { onOpenDrawer: () => void }) {
  const [location] = useLocation();
  const { unreadNotifications } = useDashboard();

  const current = SIDEBAR_LINKS.find(l =>
    l.href === location || (l.href !== "/dashboard" && location.startsWith(l.href))
  );
  const pageName = current?.label ?? "Dashboard";
  const notifBadge = unreadNotifications > 0 ? unreadNotifications : null;

  return (
    <div className="lg:hidden sticky top-0 z-20 bg-white border-b border-border px-4 h-12 flex items-center gap-3 shadow-sm">
      <button
        onClick={onOpenDrawer}
        aria-label="Open dashboard menu"
        className="flex items-center justify-center w-9 h-9 rounded-xl hover:bg-muted transition-colors text-foreground shrink-0"
      >
        <Menu className="w-5 h-5" />
      </button>
      <span className="font-serif font-semibold text-base text-foreground flex-1 truncate">{pageName}</span>
      {notifBadge && (
        <Link href="/notifications"
          className="relative flex items-center justify-center w-9 h-9 rounded-xl hover:bg-muted transition-colors shrink-0">
          <Bell className="w-4.5 h-4.5 text-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </Link>
      )}
    </div>
  );
}

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      {/* Top nav — pure public navigation, no dashboard controls */}
      <div className="sticky top-0 z-30">
        <TopNav />
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Desktop sidebar */}
        <LeftSidebar />

        {/* Mobile drawer */}
        <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

        {/* Page content */}
        <main className="flex-1 min-w-0 flex flex-col overflow-y-auto">
          {/* Mobile/tablet top bar with sidebar toggle — lives INSIDE dashboard */}
          <DashboardMobileBar onOpenDrawer={() => setDrawerOpen(true)} />
          <div className="flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
