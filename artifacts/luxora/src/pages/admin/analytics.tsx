import { useState, useEffect } from "react";
import { BarChart3, TrendingUp, Download, Lightbulb } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend,
} from "recharts";
import { adminFetch } from "@/hooks/useAdminData";

const COLORS = ["#b5965a", "#3b82f6", "#22c55e", "#ef4444", "#f59e0b"];
const WEEKS = ["Week 1","Week 2","Week 3","Week 4","Week 5"];

export default function Analytics() {
  const [data, setData] = useState<any>(null);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminFetch("/admin/analytics"),
      adminFetch("/admin/revenue"),
    ])
      .then(([analytics, rev]) => {
        setData(analytics);
        setRevenueData(rev?.data ?? []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="h-8 bg-gray-100 rounded-xl w-64 animate-pulse" />
        <div className="grid grid-cols-4 gap-4">{[1,2,3,4].map(i => <div key={i} className="h-28 bg-gray-100 rounded-2xl animate-pulse" />)}</div>
        <div className="grid grid-cols-3 gap-5">{[1,2,3].map(i => <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse" />)}</div>
      </div>
    );
  }

  const revenueLineData = revenueData.length > 0
    ? revenueData.map((r: any) => ({
        date: new Date(r.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
        revenue: r.revenue,
      }))
    : [];

  const pieData = (data?.bookingsByStatus ?? []).map((b: any, i: number) => ({
    name: b.status.charAt(0).toUpperCase() + b.status.slice(1),
    value: b.count,
    fill: COLORS[i],
  }));

  const catData = (data?.revenueByCategory ?? []).map((c: any, i: number) => ({
    name: c.category, value: c.total, fill: COLORS[i % COLORS.length],
  }));

  const locationData = (data?.topLocations ?? []).map((l: any) => ({
    name: l.location?.split(" ")[0] ?? l.location, revenue: l.revenue,
  }));

  const weeklyData = (data?.weeklyData ?? []).map((w: any) => ({
    name: w.week, "This Month": w.thisMonth, "Last Month": w.lastMonth,
  }));

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Reports & Analytics</nav>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-primary hover:text-primary">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: `₹${((data?.totalRevenue ?? 0) / 1000).toFixed(1)}K`, sub: "+18.6% from last month", color: "text-primary" },
          { label: "Total Bookings", value: (data?.totalBookings ?? 0).toLocaleString(), sub: "+12.5% from last month", color: "text-blue-600" },
          { label: "Total Customers", value: (data?.totalCustomers ?? 0).toLocaleString(), sub: "+11.3% from last month", color: "text-green-600" },
          { label: "Avg Booking Value", value: `₹${(data?.avgBookingValue ?? 0).toLocaleString()}`, sub: "+6.8% from last month", color: "text-purple-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-sm font-medium text-gray-500 mb-2">{s.label}</p>
            <p className={`text-2xl font-black ${s.color} mb-1`}>{s.value}</p>
            <p className="text-xs text-green-600 font-medium">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Revenue + Booking Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-gray-800">Revenue Overview</h2>
            <select className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 bg-gray-50">
              <option>Daily</option><option>Weekly</option><option>Monthly</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueLineData}>
              <defs>
                <linearGradient id="revGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#b5965a" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#b5965a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: any) => [`₹${Number(v).toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb" }} />
              <Area type="monotone" dataKey="revenue" stroke="#b5965a" strokeWidth={2.5} fill="url(#revGrad2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-5">Bookings by Status</h2>
          {pieData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                    {pieData.map((e: any, i: number) => <Cell key={i} fill={e.fill} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "10px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {pieData.map((d: any) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ background: d.fill }} />
                      <span className="text-gray-600">{d.name}</span>
                    </div>
                    <span className="font-semibold">{d.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : <div className="flex items-center justify-center h-40 text-gray-400 text-sm">No data</div>}
        </div>
      </div>

      {/* Category + Top Locations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Revenue by Category</h2>
          {catData.length > 0 ? (
            <div className="space-y-3">
              {catData.map((c: any, i: number) => {
                const totalCat = catData.reduce((s: number, x: any) => s + x.value, 0) || 1;
                const pct = Math.round((c.value / totalCat) * 100);
                return (
                  <div key={c.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: c.fill }} />
                        <span className="font-medium text-gray-700">{c.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-xs">{pct}%</span>
                        <span className="font-bold text-gray-800">₹{(c.value / 1000).toFixed(0)}K</span>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: c.fill }} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : <p className="text-gray-400 text-sm text-center py-8">No data yet</p>}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Top Performing Locations</h2>
          {locationData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={locationData} layout="vertical" barSize={16}>
                <XAxis type="number" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#374151" }} axisLine={false} tickLine={false} width={60} />
                <Tooltip formatter={(v: any) => [`₹${Number(v).toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb" }} />
                <Bar dataKey="revenue" fill="#b5965a" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="text-gray-400 text-sm text-center py-8">No location data yet</p>}
        </div>
      </div>

      {/* Monthly Comparison + Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Monthly Comparison</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} barSize={18}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb" }} />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="This Month" fill="#b5965a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Last Month" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-primary" /> Recent Insights
          </h2>
          <div className="space-y-3">
            {(data?.insights ?? []).map((insight: string, i: number) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <TrendingUp className="w-3 h-3 text-primary" />
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{insight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
