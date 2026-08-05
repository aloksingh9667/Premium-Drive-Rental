import { useState } from "react";
import { ScrollText, Search, Download, Info, AlertTriangle, XCircle, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAdminList } from "@/hooks/useAdminData";

const LEVEL_STYLE: Record<string, { cls: string; icon: any }> = {
  info:    { cls: "bg-blue-50 text-blue-700 border-blue-200", icon: Info },
  warning: { cls: "bg-yellow-50 text-yellow-700 border-yellow-200", icon: AlertTriangle },
  error:   { cls: "bg-red-50 text-red-600 border-red-200", icon: XCircle },
};

const MODULES = ["Bookings","Fleet","Customers","Payments","Reviews","Blogs","Offers","Locations","Employees","Roles","Settings","Login","System","API","Backup"];

export default function SystemLogs() {
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const { data: logs, total, pages, page, loading, extra, load } = useAdminList("/admin/logs", { limit: "20" });

  const filtered = logs.filter(l => {
    if (moduleFilter !== "all" && l.module !== moduleFilter) return false;
    if (levelFilter !== "all" && l.logLevel !== levelFilter) return false;
    if (search && !l.details?.toLowerCase().includes(search.toLowerCase()) && !l.userName?.toLowerCase().includes(search.toLowerCase()) && !l.action?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">System Logs</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › System Logs</nav></div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-primary hover:text-primary">
          <Download className="w-4 h-4" /> Export Logs
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Logs", value: total, color: "text-gray-800" },
          { label: "Login Logs", value: extra.loginLogs ?? 0, color: "text-blue-600" },
          { label: "Error Logs", value: extra.errorLogs ?? 0, color: "text-red-500" },
          { label: "Warnings", value: extra.warnLogs ?? 0, color: "text-yellow-600" },
        ].map(s => <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4"><p className="text-xs font-medium text-gray-500 mb-1">{s.label}</p><p className={`text-2xl font-black ${s.color}`}>{s.value}</p></div>)}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]"><Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search logs..." className="pl-10 h-10" value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="h-10 border border-input rounded-xl px-3 text-sm bg-background min-w-[160px]"
          value={moduleFilter} onChange={e => { setModuleFilter(e.target.value); load(1, { module: e.target.value !== "all" ? e.target.value : "" }); }}>
          <option value="all">All Modules</option>
          {MODULES.map(m => <option key={m}>{m}</option>)}
        </select>
        <select className="h-10 border border-input rounded-xl px-3 text-sm bg-background min-w-[130px]"
          value={levelFilter} onChange={e => { setLevelFilter(e.target.value); load(1, { level: e.target.value !== "all" ? e.target.value : "" }); }}>
          <option value="all">All Levels</option>
          <option value="info">Info</option>
          <option value="warning">Warning</option>
          <option value="error">Error</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 bg-gray-50">
              {["ID","Date & Time","User","Module","Action","Details","IP Address","Level"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? [1,2,3,4,5,6].map(i => <tr key={i} className="animate-pulse">{[...Array(8)].map((_,j) => <td key={j} className="px-4 py-3"><div className="h-3.5 bg-gray-100 rounded" /></td>)}</tr>) :
              filtered.length === 0 ? <tr><td colSpan={8} className="text-center py-16 text-gray-400">
                <ScrollText className="w-10 h-10 mx-auto mb-2 opacity-40" />
                <p>{logs.length === 0 ? "No logs yet — perform admin actions to generate logs" : "No logs match your filters"}</p>
              </td></tr> :
              filtered.map((log: any) => {
                const levelInfo = LEVEL_STYLE[log.logLevel ?? "info"] ?? LEVEL_STYLE.info;
                const LevelIcon = levelInfo.icon;
                return (
                  <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-gray-400">LOG-{String(log.id).padStart(5, "0")}</td>
                    <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                      <p>{new Date(log.createdAt).toLocaleDateString()}</p>
                      <p className="text-[11px] text-gray-400">{new Date(log.createdAt).toLocaleTimeString()}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-semibold text-gray-700">{log.userName ?? "System"}</p>
                    </td>
                    <td className="px-4 py-3"><span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{log.module}</span></td>
                    <td className="px-4 py-3 text-xs font-medium text-gray-700">{log.action}</td>
                    <td className="px-4 py-3 max-w-[200px]"><p className="text-xs text-gray-500 truncate">{log.details ?? "—"}</p></td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-400">{log.ipAddress ?? "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border capitalize ${levelInfo.cls}`}>
                        <LevelIcon className="w-3 h-3" />{log.logLevel ?? "info"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {pages > 1 && <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-500">{total} total log entries</p>
          <div className="flex gap-1">{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => load(p, { module: moduleFilter !== "all" ? moduleFilter : "", level: levelFilter !== "all" ? levelFilter : "" })} className={`w-8 h-8 rounded-lg text-xs font-semibold ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{p}</button>)}</div>
        </div>}
      </div>
    </div>
  );
}
