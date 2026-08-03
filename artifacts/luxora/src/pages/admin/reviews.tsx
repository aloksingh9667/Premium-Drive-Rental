import { useState } from "react";
import { Star, Search, CheckCircle, XCircle, Clock, ThumbsUp, ThumbsDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const STATUS_STYLE: Record<string, string> = {
  approved: "bg-green-50 text-green-700 border-green-200",
  pending:  "bg-yellow-50 text-yellow-700 border-yellow-200",
  rejected: "bg-red-50 text-red-600 border-red-200",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} className={`w-3.5 h-3.5 ${i <= rating ? "fill-primary text-primary" : "text-gray-200"}`} />
      ))}
    </div>
  );
}

export default function ReviewsManagement() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const { toast } = useToast();
  const { data: reviews, total, pages, page, loading, extra, load } = useAdminList("/admin/reviews", { limit: "15" });

  const filtered = reviews.filter(r => {
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    if (search && !r.reviewer?.name?.toLowerCase().includes(search.toLowerCase()) && !r.car?.name?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const updateStatus = async (id: number, status: string) => {
    try {
      await adminFetch(`/admin/reviews/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      toast({ title: `Review ${status}!` });
      load(page);
    } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
  };

  const pendingCount = reviews.filter(r => r.status === "pending").length;
  const approvedCount = reviews.filter(r => r.status === "approved").length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Reviews & Ratings</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Reviews & Ratings</nav></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Reviews", value: total, color: "text-gray-800" },
          { label: "Avg Rating", value: `${extra.avgRating ?? "—"} ★`, color: "text-primary" },
          { label: "Approved", value: approvedCount, color: "text-green-600" },
          { label: "Pending", value: extra.pendingCount ?? pendingCount, color: "text-yellow-600" },
        ].map(s => <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4"><p className="text-xs font-medium text-gray-500 mb-1">{s.label}</p><p className={`text-2xl font-black ${s.color}`}>{s.value}</p></div>)}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search by reviewer or car..." className="pl-10 h-10" value={search} onChange={e => setSearch(e.target.value)} /></div>
        <div className="flex gap-2 flex-wrap">
          {["all","approved","pending","rejected"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${statusFilter === s ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 bg-gray-50">
              {["Reviewer","Car","Rating","Review","Date","Status","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? [1,2,3,4,5].map(i => <tr key={i} className="animate-pulse">{[...Array(7)].map((_,j) => <td key={j} className="px-4 py-4"><div className="h-4 bg-gray-100 rounded" /></td>)}</tr>) :
              filtered.length === 0 ? <tr><td colSpan={7} className="text-center py-16 text-gray-400"><Star className="w-10 h-10 mx-auto mb-2 opacity-40" /><p>No reviews found</p></td></tr> :
              filtered.map((r: any) => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                        {(r.reviewer?.name ?? "U").slice(0, 1).toUpperCase()}
                      </div>
                      <div><p className="font-semibold text-gray-800 text-xs">{r.reviewer?.name ?? "—"}</p>
                        <p className="text-[11px] text-gray-400">{r.reviewer?.email ?? "—"}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      {r.car?.images?.[0] && <div className="w-10 h-7 rounded overflow-hidden bg-gray-100 shrink-0"><img src={r.car.images[0]} alt="" className="w-full h-full object-cover" /></div>}
                      <p className="text-xs font-medium text-gray-700">{r.car?.name ?? "—"}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4"><StarRating rating={Number(r.rating)} /></td>
                  <td className="px-4 py-4 max-w-[200px]"><p className="text-xs text-gray-600 line-clamp-2">{r.comment ?? r.review ?? "—"}</p></td>
                  <td className="px-4 py-4 text-gray-400 text-xs whitespace-nowrap">{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-4">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_STYLE[r.status ?? "pending"]}`}>{r.status ?? "pending"}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1">
                      {r.status !== "approved" && (
                        <button onClick={() => updateStatus(r.id, "approved")} title="Approve" className="p-1.5 rounded-lg hover:bg-green-50 text-green-600 transition-colors"><ThumbsUp className="w-3.5 h-3.5" /></button>
                      )}
                      {r.status !== "rejected" && (
                        <button onClick={() => updateStatus(r.id, "rejected")} title="Reject" className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors"><ThumbsDown className="w-3.5 h-3.5" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pages > 1 && <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-500">{total} total reviews</p>
          <div className="flex gap-1">{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => load(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{p}</button>)}</div>
        </div>}
      </div>
    </div>
  );
}
