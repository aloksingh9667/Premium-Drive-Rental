import { Link } from "wouter";
import { Calendar, Car, Wallet, Star, ArrowRight, Clock, MapPin, TrendingUp, Gift, Users } from "lucide-react";
import { useGetDashboardSummary, useGetUserStats, useGetUserProfile } from "@workspace/api-client-react";

function StatCard({ label, value, icon: Icon, color }: { label: string; value: string; icon: any; color: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-border shadow-sm flex items-start gap-4">
      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 ${color}`}>
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
      <div>
        <p className="text-muted-foreground text-xs sm:text-sm font-medium">{label}</p>
        <p className="font-mono text-2xl sm:text-3xl font-black text-foreground mt-0.5">{value}</p>
      </div>
    </div>
  );
}

const STATUS_COLORS: Record<string, string> = {
  upcoming:  "bg-blue-100 text-blue-700",
  active:    "bg-green-100 text-green-700",
  completed: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-100 text-red-600",
};

export default function Dashboard() {
  const { data: summary, isLoading: summaryLoading } = useGetDashboardSummary();
  const { data: stats,   isLoading: statsLoading   } = useGetUserStats();
  const { data: profile                             } = useGetUserProfile();

  const userName = profile?.name ?? "John Doe";
  const upcomingBookings = summary?.upcomingBookings ?? [];
  const recentBookings   = summary?.recentBookings   ?? [];

  const statCards = [
    { label:"Total Bookings", value: String(stats?.totalBookings ?? 12), icon: Calendar, color: "bg-primary/10 text-primary" },
    { label:"Active Drives",  value: "1",                                 icon: Car,      color: "bg-green-100 text-green-600" },
    { label:"Wallet Balance", value: `₹${((stats?.walletBalance ?? 12450)/1000).toFixed(1)}K`, icon: Wallet, color: "bg-purple-100 text-purple-600" },
    { label:"Loyalty Points", value: String((stats?.loyaltyPoints ?? 2340).toLocaleString()), icon: Star,   color: "bg-amber-100 text-amber-600" },
  ];

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
            Welcome back, {userName.split(" ")[0]} 👋
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Here's an overview of your account and recent activity.</p>
        </div>
        <Link href="/cars"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2 shrink-0">
          <Car className="w-4 h-4" /> Book a Car
        </Link>
      </div>

      {/* Stat Cards */}
      {statsLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 sm:gap-6">
          {[...Array(4)].map((_,i) => (
            <div key={i} className="bg-white rounded-2xl p-5 sm:p-6 border border-border animate-pulse">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-muted rounded-2xl shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 bg-muted rounded w-3/4" />
                  <div className="h-7 bg-muted rounded w-1/2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 sm:gap-6">
          {statCards.map(s => <StatCard key={s.label} {...s} />)}
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { href:"/cars",       icon:Car,      label:"Browse Cars",    bg:"bg-primary/5" },
          { href:"/bookings",   icon:Calendar, label:"My Bookings",    bg:"bg-blue-50" },
          { href:"/wallet",     icon:Wallet,   label:"My Wallet",      bg:"bg-purple-50" },
          { href:"/referrals",  icon:Gift,     label:"Refer & Earn",   bg:"bg-green-50" },
        ].map(a => (
          <Link key={a.href} href={a.href}
            className={`${a.bg} rounded-2xl p-4 flex flex-col items-center text-center gap-2 hover:shadow-md transition-shadow border border-border`}>
            <a.icon className="w-6 h-6 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-foreground">{a.label}</span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {/* Upcoming Bookings */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif font-bold text-lg sm:text-xl">Upcoming Bookings</h2>
            <Link href="/bookings" className="text-primary text-xs font-semibold flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-3 h-3"/>
            </Link>
          </div>

          {summaryLoading ? (
            <div className="space-y-3">
              {[1,2].map(i => (
                <div key={i} className="flex gap-3 animate-pulse">
                  <div className="w-16 h-12 bg-muted rounded-xl shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : upcomingBookings.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-border rounded-xl bg-muted/30">
              <Car className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground text-sm">No upcoming bookings.</p>
              <Link href="/cars"
                className="mt-3 inline-block text-primary text-sm font-semibold border border-primary px-4 py-1.5 rounded-xl hover:bg-primary/5 transition-colors">
                Browse Cars
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingBookings.slice(0,3).map((b: any) => (
                <div key={b.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <div className="w-14 h-10 bg-muted rounded-xl shrink-0 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=100&h=70&fit=crop" alt=""
                      className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{b.bookingRef}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3"/> {b.pickupDate} – {b.returnDate}
                    </p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${STATUS_COLORS[b.status] ?? "bg-muted text-muted-foreground"}`}>
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif font-bold text-lg sm:text-xl">Recent Bookings</h2>
            <Link href="/bookings" className="text-primary text-xs font-semibold flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-3 h-3"/>
            </Link>
          </div>

          {summaryLoading ? (
            <div className="space-y-4">
              {[1,2,3].map(i => (
                <div key={i} className="flex justify-between animate-pulse py-2 border-b border-border last:border-0">
                  <div className="space-y-1">
                    <div className="h-3 bg-muted rounded w-32" />
                    <div className="h-3 bg-muted rounded w-20" />
                  </div>
                  <div className="space-y-1 text-right">
                    <div className="h-3 bg-muted rounded w-16" />
                    <div className="h-4 bg-muted rounded w-16" />
                  </div>
                </div>
              ))}
            </div>
          ) : recentBookings.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-border rounded-xl bg-muted/30">
              <p className="text-muted-foreground text-sm">No recent bookings found.</p>
            </div>
          ) : (
            <div className="space-y-0">
              {recentBookings.slice(0,4).map((b: any) => (
                <div key={b.id} className="flex justify-between items-center py-3 border-b border-border last:border-0 gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">{b.bookingRef}</p>
                    <p className="text-xs text-muted-foreground">{b.pickupDate} – {b.returnDate}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono font-semibold text-sm">₹{Number(b.totalAmount).toLocaleString()}</p>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${STATUS_COLORS[b.status] ?? "bg-muted text-muted-foreground"}`}>
                      {b.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Wallet Promo Card */}
      <div className="bg-secondary rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center shrink-0">
            <Wallet className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-white">Luxora Wallet Balance</p>
            <p className="font-mono text-2xl font-black text-primary">₹{(stats?.walletBalance ?? 12450).toLocaleString()}</p>
            <p className="text-white/60 text-xs mt-0.5">{(stats?.loyaltyPoints ?? 2340).toLocaleString()} Loyalty Points available</p>
          </div>
        </div>
        <Link href="/wallet"
          className="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center gap-2 shrink-0">
          <TrendingUp className="w-4 h-4" /> Manage Wallet
        </Link>
      </div>
    </div>
  );
}
