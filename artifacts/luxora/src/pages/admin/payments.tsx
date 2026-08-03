import { useState } from "react";
import { CreditCard, Search, Download, TrendingUp, CheckCircle, XCircle, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAdminList } from "@/hooks/useAdminData";

const METHOD_ICONS: Record<string, string> = {
  "visa": "💳",
  "mastercard": "💳",
  "razorpay": "🏦",
  "upi": "📱",
  "net_banking": "🏛️",
  "wallet": "👛",
  "cash": "💵",
};

const STATUS_STYLE: Record<string, string> = {
  credit:  "bg-green-50 text-green-700 border-green-200",
  debit:   "bg-red-50 text-red-600 border-red-200",
  refund:  "bg-purple-50 text-purple-700 border-purple-200",
  bonus:   "bg-blue-50 text-blue-700 border-blue-200",
};

export default function PaymentsManagement() {
  const [search, setSearch] = useState("");
  const { data: payments, total, pages, page, loading, extra, load } = useAdminList("/admin/payments", { limit: "15" });

  const filtered = payments.filter(p =>
    !search ||
    p.description?.toLowerCase().includes(search.toLowerCase()) ||
    p.customer?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = extra.totalRevenue ?? 0;
  const creditCount = payments.filter(p => p.type === "credit").length;
  const debitCount = payments.filter(p => p.type === "debit").length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Payments Management</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Payments</nav>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-primary hover:text-primary">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Transactions", value: total.toLocaleString(), color: "text-gray-800", icon: CreditCard },
          { label: "Total Revenue", value: `₹${(totalRevenue / 1000).toFixed(1)}K`, color: "text-green-600", icon: TrendingUp },
          { label: "Credits", value: creditCount, color: "text-blue-600", icon: CheckCircle },
          { label: "Debits", value: debitCount, color: "text-red-500", icon: XCircle },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between mb-3">
                <p className="text-sm font-medium text-gray-500">{s.label}</p>
                <Icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search by transaction or customer..." className="pl-10 h-10"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Transaction ID","Customer","Amount","Type","Description","Date & Time","Status"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [1,2,3,4,5].map(i => (
                  <tr key={i} className="animate-pulse">
                    {[...Array(7)].map((_,j) => <td key={j} className="px-4 py-4"><div className="h-4 bg-gray-100 rounded" /></td>)}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-16 text-gray-400">
                  <CreditCard className="w-10 h-10 mx-auto mb-2 opacity-40" /><p>No transactions found</p>
                </td></tr>
              ) : filtered.map((p: any) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <p className="font-mono text-xs font-bold text-gray-500">TXN{String(p.id).padStart(8, "0")}</p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                        {(p.customer?.name ?? "U").slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-xs">{p.customer?.name ?? "—"}</p>
                        <p className="text-[11px] text-gray-400">{p.customer?.email ?? "—"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <p className={`font-bold text-sm ${p.type === "credit" || p.type === "bonus" ? "text-green-600" : "text-red-500"}`}>
                      {p.type === "credit" || p.type === "bonus" ? "+" : "-"}₹{Number(p.amount).toLocaleString()}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_STYLE[p.type] ?? "bg-gray-50 text-gray-600 border-gray-200"}`}>
                      {p.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-gray-600 text-xs max-w-[200px] truncate">{p.description ?? "—"}</td>
                  <td className="px-4 py-4 text-gray-500 text-xs whitespace-nowrap">
                    {new Date(p.createdAt).toLocaleDateString()} {new Date(p.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${p.type === "credit" || p.type === "bonus" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                      {p.type === "credit" || p.type === "bonus" ? "Success" : "Completed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pages > 1 && (
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-500">Showing {payments.length} of {total} transactions</p>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => load(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{p}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
