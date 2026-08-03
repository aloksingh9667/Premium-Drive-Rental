import { useState } from "react";
import { Link } from "wouter";
import {
  Calendar, DollarSign, Car, Users, TrendingUp, TrendingDown,
  Eye, ArrowRight, Star, CheckCircle, Clock, XCircle,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend,
} from "recharts";
import { useAdminData } from "@/hooks/useAdminData";

const REVENUE_DATA = [
  { date: "01 May", revenue: 42000, bookings: 18 },
  { date: "05 May", revenue: 58000, bookings: 24 },
  { date: "10 May", revenue: 51000, bookings: 21 },
  { date: "15 May", revenue: 73000, bookings: 31 },
  { date: "20 May", revenue: 67000, bookings: 28 },
  { date: "25 May", revenue: 89000, bookings: 38 },
  { date: "30 May", revenue: 95000, bookings: 42 },
];

const STATUS_COLORS: Record<string, string> = {
  confirmed: "#b5965a",
  upcoming: "#3b82f6",
  cancelled: "#ef4444",
  completed: "#6b7280",
  active: "#22c55e",
};

const CATEGORY_COLORS = ["#b5965a", "#3b82f6", "#22c55e", "#f59e0b"];

function StatCard({ title, value, icon: Icon, color, trend, trendLabel }: any) {
  const isPositive = parseFloat(trend) >= 0;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <p className={`text-2xl font-black ${color}`}>{value}</p>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color.replace("text-", "bg-").replace("-600", "-50").replace("-700", "-50")}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
      </div>
      <div className="flex items-center gap-1 text-xs font-medium">
        {isPositive ? <TrendingUp className="w-3.5 h-3.5 text-green-500" /> : <TrendingDown className="w-3.5 h-3.5 text-red-500" />}
        <span className={isPositive ? "text-green-600" : "text-red-600"}>{trend}%</span>
        <span className="text-gray-400 font-normal">{trendLabel}</span>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { stats, loading, recentBookings, recentCustomers, topVehicles, bookingStatus, revenueByCategory } = useAdminData();

  const pieData = bookingStatus.map((b: any) => ({
    name: b.status.charAt(0).toUpperCase() + b.status.slice(1),
    value: b.count,
    fill: STATUS_COLORS[b.status] ?? "#6b7280",
  }));

  const catData = revenueByCategory.map((r: any, i: number) => ({
    name: r.category,
    value: r.total,
    fill: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="text-primary hover:underline text-sm font-medium">Home</Link>
          <span>›</span>
          <span className="text-gray-700 font-medium">Dashboard</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Bookings" value={loading ? "..." : stats.totalBookings.toLocaleString()} icon={Calendar} color="text-primary" trend="+12.5" trendLabel="from last month" />
        <StatCard title="Total Revenue" value={loading ? "..." : `₹${(stats.totalRevenue / 1000).toFixed(1)}K`} icon={DollarSign} color="text-green-600" trend="+18.6" trendLabel="from last month" />
        <StatCard title="Total Cars" value={loading ? "..." : stats.totalCars.toString()} icon={Car} color="text-blue-600" trend="+8.5" trendLabel="from last month" />
        <StatCard title="Total Customers" value={loading ? "..." : stats.totalCustomers.toLocaleString()} icon={Users} color="text-purple-600" trend="+11.3" trendLabel="from last month" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-gray-800 text-base">Revenue Overview</h2>
              <p className="text-xs text-gray-400 mt-0.5">01 May – 30 May 2024</p>
            </div>
            <select className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 bg-gray-50">
              <option>This Month</option>
              <option>Last Month</option>
              <option>This Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE_DATA}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#b5965a" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#b5965a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: any) => [`₹${Number(v).toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} />
              <Area type="monotone" dataKey="revenue" stroke="#b5965a" strokeWidth={2.5} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Booking Status Pie */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 text-base mb-5">Booking Status</h2>
          {pieData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                    {pieData.map((entry: any, i: number) => <Cell key={i} fill={entry.fill} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-3">
                {pieData.map((d: any) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ background: d.fill }} />
                      <span className="text-gray-600">{d.name}</span>
                    </div>
                    <span className="font-semibold text-gray-800">{d.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-40 text-gray-400 text-sm">No data yet</div>
          )}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Top Vehicles */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800 text-base">Top Vehicles</h2>
            <Link href="/admin/fleet" className="text-xs text-primary hover:underline font-medium">View All</Link>
          </div>
          <div className="space-y-3">
            {loading ? (
              [1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-3 animate-pulse">
                  <div className="w-12 h-8 bg-gray-100 rounded-lg" />
                  <div className="flex-1 space-y-1"><div className="h-3 bg-gray-100 rounded w-32" /><div className="h-2 bg-gray-100 rounded w-20" /></div>
                </div>
              ))
            ) : topVehicles.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-4">No data yet</p>
            ) : topVehicles.slice(0, 5).map((v: any, i: number) => (
              <div key={v.id} className="flex items-center gap-3">
                <div className="w-12 h-8 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                  {v.images?.[0] ? (
                    <img src={v.images[0]} alt={v.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><Car className="w-4 h-4 text-gray-300" /></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{v.name}</p>
                  <p className="text-xs text-gray-400">{v.totalBookings} bookings · ₹{Number(v.totalRevenue).toLocaleString()}</p>
                </div>
                <span className="text-xs font-bold text-gray-400">#{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800 text-base">Recent Bookings</h2>
            <Link href="/admin/bookings" className="text-xs text-primary hover:underline font-medium">View All</Link>
          </div>
          <div className="space-y-3">
            {loading ? (
              [1, 2, 3, 4].map((i) => <div key={i} className="h-12 bg-gray-50 rounded-xl animate-pulse" />)
            ) : recentBookings.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-4">No bookings yet</p>
            ) : recentBookings.slice(0, 5).map((b: any) => (
              <div key={b.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate">{b.customer?.name ?? "User"}</p>
                  <p className="text-[11px] text-gray-400 truncate">{b.car?.name ?? "Car"} · {b.bookingRef}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-gray-800">₹{Number(b.totalAmount).toLocaleString()}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    b.status === "confirmed" ? "bg-green-50 text-green-700" :
                    b.status === "upcoming" ? "bg-blue-50 text-blue-700" :
                    b.status === "cancelled" ? "bg-red-50 text-red-600" :
                    "bg-gray-50 text-gray-600"
                  }`}>{b.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Customers */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800 text-base">Recent Customers</h2>
            <Link href="/admin/customers" className="text-xs text-primary hover:underline font-medium">View All</Link>
          </div>
          <div className="space-y-3">
            {loading ? (
              [1, 2, 3, 4].map((i) => <div key={i} className="h-12 bg-gray-50 rounded-xl animate-pulse" />)
            ) : recentCustomers.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-4">No customers yet</p>
            ) : recentCustomers.map((c: any) => (
              <div key={c.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                  {c.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate">{c.name}</p>
                  <p className="text-[11px] text-gray-400 truncate">{c.email}</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" title="Active" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue by Category */}
      {catData.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 text-base mb-5">Revenue by Category</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={catData} barSize={40}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: any) => [`₹${Number(v).toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb" }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {catData.map((entry: any, i: number) => <Cell key={i} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
