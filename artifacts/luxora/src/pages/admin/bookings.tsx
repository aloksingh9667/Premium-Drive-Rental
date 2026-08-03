import { useState } from "react";
import { Calendar, Search, Download, Eye, Edit, CheckCircle, XCircle, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const STATUS_STYLES: Record<string, string> = {
  confirmed: "bg-green-50 text-green-700 border-green-200",
  upcoming:  "bg-blue-50 text-blue-700 border-blue-200",
  active:    "bg-emerald-50 text-emerald-700 border-emerald-200",
  completed: "bg-gray-100 text-gray-600 border-gray-200",
  cancelled: "bg-red-50 text-red-600 border-red-200",
};

const PAYMENT_STYLES: Record<string, string> = {
  paid:    "bg-green-50 text-green-700",
  pending: "bg-yellow-50 text-yellow-700",
  refunded:"bg-purple-50 text-purple-700",
  failed:  "bg-red-50 text-red-600",
};

function BookingDetailModal({ booking, onClose, onStatusChange }: any) {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  const updateStatus = async (status: string) => {
    setSaving(true);
    try {
      await adminFetch(`/admin/bookings/${booking.id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      toast({ title: "Status updated!" });
      onStatusChange();
      onClose();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif">Booking {booking.bookingRef}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: "Customer", value: booking.customer?.name ?? "—" },
              { label: "Email", value: booking.customer?.email ?? "—" },
              { label: "Car", value: booking.car?.name ?? "—" },
              { label: "Pickup", value: booking.pickupDate },
              { label: "Return", value: booking.returnDate },
              { label: "Location", value: booking.pickupLocation },
              { label: "Amount", value: `₹${Number(booking.totalAmount).toLocaleString()}` },
              { label: "Status", value: booking.status },
            ].map(({ label, value }) => (
              <div key={label} className="p-3 bg-gray-50 rounded-xl">
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className="font-semibold text-gray-800 capitalize">{value}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Update Status</p>
            <div className="flex flex-wrap gap-2">
              {["confirmed", "active", "completed", "cancelled"].map(s => (
                <button key={s} disabled={booking.status === s || saving}
                  onClick={() => updateStatus(s)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize border transition-all ${booking.status === s ? "bg-primary text-white border-primary" : "bg-white border-gray-200 text-gray-600 hover:border-primary hover:text-primary"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function BookingsManagement() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [viewBooking, setViewBooking] = useState<any>(null);
  const { data: bookings, total, pages, page, loading, load } = useAdminList("/admin/bookings", { limit: "15" });

  const filtered = bookings.filter(b => {
    if (statusFilter !== "all" && b.status !== statusFilter) return false;
    if (search && !b.bookingRef?.toLowerCase().includes(search.toLowerCase()) &&
        !b.customer?.name?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const counts = ["confirmed","upcoming","active","completed","cancelled"].reduce((acc, s) => {
    acc[s] = bookings.filter(b => b.status === s).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Bookings Management</h1>
          <nav className="text-xs text-gray-400 mt-1">
            <a href="/admin" className="hover:text-primary">Home</a> › Bookings
          </nav>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-primary hover:text-primary transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: "Total", value: total, color: "text-gray-800" },
          { label: "Confirmed", value: counts.confirmed ?? 0, color: "text-green-600" },
          { label: "Pending", value: counts.upcoming ?? 0, color: "text-blue-600" },
          { label: "Cancelled", value: counts.cancelled ?? 0, color: "text-red-500" },
          { label: "Completed", value: counts.completed ?? 0, color: "text-gray-500" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
            <p className="text-xs font-medium text-gray-500 mb-1">{s.label}</p>
            <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input placeholder="Search by booking ID or customer..." className="pl-10 h-10"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="h-10 border border-input rounded-xl px-3 text-sm bg-background min-w-[140px]"
            value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            {["confirmed","upcoming","active","completed","cancelled"].map(s => (
              <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Booking ID","Customer","Car Details","Pick-up / Drop-off","Amount","Status","Actions"].map(h => (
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
                  <Calendar className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p>No bookings found</p>
                </td></tr>
              ) : filtered.map((b: any) => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <p className="font-mono text-xs font-bold text-gray-600">{b.bookingRef}</p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                        {(b.customer?.name ?? "U").slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-xs">{b.customer?.name ?? "—"}</p>
                        <p className="text-[11px] text-gray-400">{b.customer?.email ?? "—"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-8 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        {b.car?.images?.[0] ? <img src={b.car.images[0]} alt="" className="w-full h-full object-cover" /> : null}
                      </div>
                      <p className="text-xs font-semibold text-gray-700">{b.car?.name ?? "—"}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-xs text-gray-600">{b.pickupDate}</p>
                    <p className="text-xs text-gray-400">{b.pickupLocation}</p>
                  </td>
                  <td className="px-4 py-4 font-bold text-gray-800">₹{Number(b.totalAmount).toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_STYLES[b.status] ?? "bg-gray-50 text-gray-600 border-gray-200"}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button onClick={() => setViewBooking(b)} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pages > 1 && (
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-500">Showing {bookings.length} of {total} bookings</p>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => load(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{p}</button>
              ))}
              <span className="text-xs text-gray-400 mx-1">…</span>
              <span className="text-xs text-gray-500">{total} total</span>
            </div>
          </div>
        )}
      </div>

      {viewBooking && <BookingDetailModal booking={viewBooking} onClose={() => setViewBooking(null)} onStatusChange={() => load(page)} />}
    </div>
  );
}
