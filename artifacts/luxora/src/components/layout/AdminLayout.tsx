import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard, Car, Calendar, Users, CreditCard, BarChart3,
  Tag, MapPin, Star, BookOpen, Settings, ScrollText, LogOut,
  Bell, Search, Menu, X, ChevronRight, ExternalLink,
  UserCog, Shield, Globe,
} from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin",            label: "Dashboard",         icon: LayoutDashboard },
  { href: "/admin/fleet",      label: "Fleet Management",  icon: Car },
  { href: "/admin/bookings",   label: "Bookings",          icon: Calendar },
  { href: "/admin/customers",  label: "Customers",         icon: Users },
  { href: "/admin/payments",   label: "Payments",          icon: CreditCard },
  { href: "/admin/analytics",  label: "Reports & Analytics", icon: BarChart3 },
  { href: "/admin/offers",     label: "Offers & Coupons",  icon: Tag },
  { href: "/admin/locations",  label: "Locations",         icon: MapPin },
  { href: "/admin/reviews",    label: "Reviews",           icon: Star },
  { href: "/admin/blogs",      label: "Blogs",             icon: BookOpen },
  { href: "/admin/employees",  label: "Employees",         icon: UserCog },
  { href: "/admin/roles",      label: "Roles & Permissions", icon: Shield },
  { href: "/admin/settings",   label: "Settings",          icon: Settings },
  { href: "/admin/logs",       label: "System Logs",       icon: ScrollText },
];

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const [location, navigate] = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
    onClose?.();
  };

  return (
    <div className="flex flex-col h-full bg-[#111827] text-white">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10 shrink-0">
        <Link href="/admin" onClick={onClose} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0">
            <span className="text-primary font-black text-lg">L</span>
          </div>
          <div className="min-w-0">
            <p className="font-serif font-bold text-sm text-white leading-tight tracking-wide">LUXORA</p>
            <p className="text-[9px] font-semibold tracking-[0.2em] text-primary/80 uppercase">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Admin Profile */}
      <div className="px-4 py-4 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 border-2 border-primary/40 shrink-0">
            <AvatarImage src={user?.avatar ?? undefined} />
            <AvatarFallback className="bg-primary/20 text-primary font-bold text-sm">
              {(user?.name ?? "A").slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-semibold text-sm text-white truncate">{user?.name ?? "Admin"}</p>
            <p className="text-[11px] text-primary/80 font-medium">Super Admin</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
        {ADMIN_NAV.map((item) => {
          const isActive = item.href === "/admin"
            ? location === "/admin"
            : location.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                isActive
                  ? "bg-primary/20 text-primary border border-primary/20"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-primary" : "text-white/40 group-hover:text-white")} />
              <span className="truncate">{item.label}</span>
              {isActive && <ChevronRight className="w-3 h-3 text-primary/60 ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Go to Website + Logout */}
      <div className="px-3 pb-4 pt-3 border-t border-white/10 space-y-1 shrink-0">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white transition-all group"
        >
          <Globe className="w-4 h-4 text-white/40 group-hover:text-white" />
          <span>Go to Website</span>
          <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
}

export function AdminLayout({ children, title }: { children: React.ReactNode; title?: string }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const [location] = useLocation();

  const currentPage = ADMIN_NAV.find((n) =>
    n.href === "/admin" ? location === "/admin" : location.startsWith(n.href)
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/5 shadow-xl">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 w-72 h-full shadow-2xl flex flex-col">
            <div className="absolute top-4 right-4 z-20">
              <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20">
                <X className="w-4 h-4" />
              </button>
            </div>
            <SidebarContent onClose={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-4 lg:px-6 h-16 flex items-center gap-4 shrink-0 shadow-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-600"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${currentPage?.label?.toLowerCase() ?? "anything"}...`}
                className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Notification Bell */}
            <button className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* View Site */}
            <Link href="/" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors border border-primary/20">
              <Globe className="w-3.5 h-3.5" />
              Website
            </Link>

            {/* Profile */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-50 border border-gray-200">
              <Avatar className="w-7 h-7">
                <AvatarImage src={user?.avatar ?? undefined} />
                <AvatarFallback className="bg-primary/20 text-primary font-bold text-xs">
                  {(user?.name ?? "A").slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-gray-800 leading-tight">{user?.name ?? "Admin"}</p>
                <p className="text-[10px] text-primary font-medium">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 lg:p-6 min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
