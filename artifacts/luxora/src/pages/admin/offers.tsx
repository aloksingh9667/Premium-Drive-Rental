import { useState } from "react";
import { Tag, Plus, Search, Edit, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const STATUS_STYLE: Record<string, string> = {
  active:    "bg-green-50 text-green-700 border-green-200",
  expired:   "bg-gray-100 text-gray-500 border-gray-200",
  scheduled: "bg-blue-50 text-blue-700 border-blue-200",
  inactive:  "bg-red-50 text-red-500 border-red-200",
};

const EMPTY = { code: "", type: "percentage", discountValue: "", maxDiscount: "", minOrderAmount: "", validFrom: "", validUntil: "", usageLimit: "", description: "", isActive: true };

function OfferModal({ open, onClose, offer, onSaved }: any) {
  const { toast } = useToast();
  const [form, setForm] = useState(offer ? { ...offer, isActive: offer.isActive ?? true } : EMPTY);
  const [saving, setSaving] = useState(false);
  const isEdit = !!offer?.id;
  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.code || !form.discountValue) { toast({ title: "Code and discount value required", variant: "destructive" }); return; }
    setSaving(true);
    try {
      if (isEdit) { await adminFetch(`/admin/offers/${offer.id}`, { method: "PATCH", body: JSON.stringify(form) }); toast({ title: "Offer updated!" }); }
      else { await adminFetch("/admin/offers", { method: "POST", body: JSON.stringify(form) }); toast({ title: "Offer created!" }); }
      onSaved(); onClose();
    } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setSaving(false); }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle className="font-serif">{isEdit ? "Edit Offer" : "Add New Offer"}</DialogTitle></DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Coupon Code *</label>
            <Input placeholder="e.g. SAVE20" value={form.code} onChange={e => set("code", e.target.value.toUpperCase())} className="h-10 font-mono" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Type</label>
            <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background" value={form.type} onChange={e => set("type", e.target.value)}>
              <option value="percentage">Percentage (%)</option><option value="flat">Flat Amount (₹)</option>
            </select></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Discount Value *</label>
            <Input type="number" placeholder={form.type === "percentage" ? "20" : "500"} value={form.discountValue} onChange={e => set("discountValue", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Max Discount (₹)</label>
            <Input type="number" placeholder="2000" value={form.maxDiscount ?? ""} onChange={e => set("maxDiscount", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Min Order (₹)</label>
            <Input type="number" placeholder="1000" value={form.minOrderAmount ?? ""} onChange={e => set("minOrderAmount", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Valid From</label>
            <Input type="date" value={form.validFrom ?? ""} onChange={e => set("validFrom", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Valid Until</label>
            <Input type="date" value={form.validUntil ?? ""} onChange={e => set("validUntil", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Usage Limit</label>
            <Input type="number" placeholder="100" value={form.usageLimit ?? ""} onChange={e => set("usageLimit", e.target.value)} className="h-10" /></div>
          <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Description</label>
            <Input placeholder="Offer description..." value={form.description ?? ""} onChange={e => set("description", e.target.value)} className="h-10" /></div>
          <div className="flex items-center gap-2 col-span-2">
            <input type="checkbox" id="active" checked={form.isActive} onChange={e => set("isActive", e.target.checked)} className="w-4 h-4 accent-primary" />
            <label htmlFor="active" className="text-sm font-medium text-gray-700">Active</label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground" onClick={handleSave} disabled={saving}>{saving ? "Saving…" : isEdit ? "Save Changes" : "Create Offer"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function OffersManagement() {
  const [search, setSearch] = useState("");
  const [addModal, setAddModal] = useState(false);
  const [editOffer, setEditOffer] = useState<any>(null);
  const [deleteOffer, setDeleteOffer] = useState<any>(null);
  const { toast } = useToast();
  const { data: offers, total, pages, page, loading, load } = useAdminList("/admin/offers", { limit: "15" });

  const filtered = offers.filter(o => !search || o.code?.toLowerCase().includes(search.toLowerCase()) || o.description?.toLowerCase().includes(search.toLowerCase()));

  const getStatus = (o: any) => {
    if (!o.isActive) return "inactive";
    if (o.validUntil && new Date(o.validUntil) < new Date()) return "expired";
    if (o.validFrom && new Date(o.validFrom) > new Date()) return "scheduled";
    return "active";
  };

  const handleDelete = async () => {
    try { await adminFetch(`/admin/offers/${deleteOffer.id}`, { method: "DELETE" }); toast({ title: "Offer deleted" }); load(page); }
    catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setDeleteOffer(null); }
  };

  const stats = [
    { label: "Total Offers", value: total, color: "text-gray-800" },
    { label: "Active", value: offers.filter(o => getStatus(o) === "active").length, color: "text-green-600" },
    { label: "Scheduled", value: offers.filter(o => getStatus(o) === "scheduled").length, color: "text-blue-600" },
    { label: "Expired", value: offers.filter(o => getStatus(o) === "expired").length, color: "text-gray-400" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Offers & Coupons</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Offers & Coupons</nav></div>
        <Button className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2" onClick={() => setAddModal(true)}>
          <Plus className="w-4 h-4" /> Add New Offer</Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(s => <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4"><p className="text-xs font-medium text-gray-500 mb-1">{s.label}</p><p className={`text-2xl font-black ${s.color}`}>{s.value}</p></div>)}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search by code or description..." className="pl-10 h-10" value={search} onChange={e => setSearch(e.target.value)} /></div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 bg-gray-50">
              {["Code","Type","Discount","Min Order","Valid Until","Usage","Status","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? [1,2,3].map(i => <tr key={i} className="animate-pulse">{[...Array(8)].map((_,j) => <td key={j} className="px-4 py-4"><div className="h-4 bg-gray-100 rounded" /></td>)}</tr>) :
              filtered.length === 0 ? <tr><td colSpan={8} className="text-center py-16 text-gray-400"><Tag className="w-10 h-10 mx-auto mb-2 opacity-40" /><p>No offers found</p></td></tr> :
              filtered.map((o: any) => {
                const status = getStatus(o);
                return (
                  <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3"><p className="font-mono font-bold text-gray-800 text-sm">{o.code}</p><p className="text-xs text-gray-400">{o.description ?? ""}</p></td>
                    <td className="px-4 py-3"><span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 capitalize">{o.type}</span></td>
                    <td className="px-4 py-3 font-bold text-primary">{o.type === "percentage" ? `${o.discountValue}% OFF` : `₹${Number(o.discountValue).toLocaleString()} OFF`}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{o.minOrderAmount ? `₹${Number(o.minOrderAmount).toLocaleString()}` : "—"}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{o.validUntil ? new Date(o.validUntil).toLocaleDateString() : "No expiry"}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{o.usageCount ?? 0}/{o.usageLimit ?? "∞"}</td>
                    <td className="px-4 py-3"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_STYLE[status]}`}>{status}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => setEditOffer(o)} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary"><Edit className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteOffer(o)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {pages > 1 && <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-500">{total} total offers</p>
          <div className="flex gap-1">{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => load(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{p}</button>)}</div>
        </div>}
      </div>

      {(addModal || editOffer) && <OfferModal open onClose={() => { setAddModal(false); setEditOffer(null); }} offer={editOffer} onSaved={() => load(page)} />}
      <AlertDialog open={!!deleteOffer} onOpenChange={() => setDeleteOffer(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete offer {deleteOffer?.code}?</AlertDialogTitle><AlertDialogDescription>This will permanently remove the coupon.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className="bg-destructive text-white" onClick={handleDelete}>Delete</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
