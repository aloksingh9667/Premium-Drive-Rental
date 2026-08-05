import { useState } from "react";
import { MapPin, Plus, Edit, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const EMPTY = { name: "", address: "", city: "", state: "", type: "pickup", isActive: true, lat: "", lng: "" };
const TYPE_STYLE: Record<string, string> = {
  pickup: "bg-blue-50 text-blue-700 border-blue-200",
  dropoff: "bg-purple-50 text-purple-700 border-purple-200",
  both: "bg-green-50 text-green-700 border-green-200",
};

function LocationModal({ open, onClose, location, onSaved }: any) {
  const { toast } = useToast();
  const [form, setForm] = useState(location ?? EMPTY);
  const [saving, setSaving] = useState(false);
  const isEdit = !!location?.id;
  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.name || !form.city) { toast({ title: "Name and city required", variant: "destructive" }); return; }
    setSaving(true);
    try {
      if (isEdit) { await adminFetch(`/admin/locations/${location.id}`, { method: "PATCH", body: JSON.stringify(form) }); toast({ title: "Location updated!" }); }
      else { await adminFetch("/admin/locations", { method: "POST", body: JSON.stringify(form) }); toast({ title: "Location added!" }); }
      onSaved(); onClose();
    } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setSaving(false); }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle className="font-serif">{isEdit ? "Edit Location" : "Add New Location"}</DialogTitle></DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Location Name *</label><Input placeholder="e.g. Mumbai Airport Terminal 2" value={form.name} onChange={e => set("name", e.target.value)} className="h-10" /></div>
          <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Address</label><Input placeholder="Full address..." value={form.address ?? ""} onChange={e => set("address", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">City *</label><Input placeholder="Mumbai" value={form.city ?? ""} onChange={e => set("city", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">State</label><Input placeholder="Maharashtra" value={form.state ?? ""} onChange={e => set("state", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Type</label>
            <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background" value={form.type} onChange={e => set("type", e.target.value)}>
              <option value="pickup">Pickup Only</option><option value="dropoff">Drop-off Only</option><option value="both">Both</option>
            </select></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Status</label>
            <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background" value={form.isActive ? "active" : "inactive"} onChange={e => set("isActive", e.target.value === "active")}>
              <option value="active">Active</option><option value="inactive">Inactive</option>
            </select></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Latitude</label><Input placeholder="e.g. 19.0760" value={form.lat ?? ""} onChange={e => set("lat", e.target.value)} className="h-10" /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Longitude</label><Input placeholder="e.g. 72.8777" value={form.lng ?? ""} onChange={e => set("lng", e.target.value)} className="h-10" /></div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground" onClick={handleSave} disabled={saving}>{saving ? "Saving…" : isEdit ? "Save Changes" : "Add Location"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function LocationsManagement() {
  const [search, setSearch] = useState("");
  const [addModal, setAddModal] = useState(false);
  const [editLoc, setEditLoc] = useState<any>(null);
  const [deleteLoc, setDeleteLoc] = useState<any>(null);
  const { toast } = useToast();
  const { data: locations, total, loading, load } = useAdminList("/admin/locations");

  const filtered = locations.filter(l => !search || l.name?.toLowerCase().includes(search.toLowerCase()) || l.city?.toLowerCase().includes(search.toLowerCase()));

  const handleDelete = async () => {
    try { await adminFetch(`/admin/locations/${deleteLoc.id}`, { method: "DELETE" }); toast({ title: "Location deleted" }); load(1); }
    catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setDeleteLoc(null); }
  };

  const pickupCount = locations.filter(l => l.type === "pickup" || l.type === "both").length;
  const dropoffCount = locations.filter(l => l.type === "dropoff" || l.type === "both").length;
  const activeCount = locations.filter(l => l.isActive !== false).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Locations Management</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Locations</nav></div>
        <Button className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2" onClick={() => setAddModal(true)}><Plus className="w-4 h-4" /> Add New Location</Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[{ label: "Total Locations", value: total, color: "text-gray-800" }, { label: "Pickup Points", value: pickupCount, color: "text-blue-600" }, { label: "Drop-off Points", value: dropoffCount, color: "text-purple-600" }, { label: "Active", value: activeCount, color: "text-green-600" }].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4"><p className="text-xs font-medium text-gray-500 mb-1">{s.label}</p><p className={`text-2xl font-black ${s.color}`}>{s.value}</p></div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search by name or city..." className="pl-10 h-10" value={search} onChange={e => setSearch(e.target.value)} /></div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 bg-gray-50">
              {["Location","City","State","Type","Status","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? [1,2,3,4].map(i => <tr key={i} className="animate-pulse">{[...Array(6)].map((_,j) => <td key={j} className="px-4 py-4"><div className="h-4 bg-gray-100 rounded" /></td>)}</tr>) :
              filtered.length === 0 ? <tr><td colSpan={6} className="text-center py-16 text-gray-400"><MapPin className="w-10 h-10 mx-auto mb-2 opacity-40" /><p>No locations found</p></td></tr> :
              filtered.map((l: any) => (
                <tr key={l.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"><MapPin className="w-4 h-4 text-primary" /></div>
                      <div><p className="font-semibold text-gray-800 text-sm">{l.name}</p>
                        <p className="text-xs text-gray-400 truncate max-w-[220px]">{l.address ?? ""}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-gray-600 font-medium text-sm">{l.city}</td>
                  <td className="px-4 py-4 text-gray-500 text-sm">{l.state ?? "—"}</td>
                  <td className="px-4 py-4"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border capitalize ${TYPE_STYLE[l.type ?? "pickup"]}`}>{l.type ?? "pickup"}</span></td>
                  <td className="px-4 py-4"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${l.isActive !== false ? "bg-green-50 text-green-700 border-green-200" : "bg-gray-100 text-gray-500 border-gray-200"}`}>{l.isActive !== false ? "Active" : "Inactive"}</span></td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setEditLoc(l)} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary"><Edit className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteLoc(l)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {(addModal || editLoc) && <LocationModal open onClose={() => { setAddModal(false); setEditLoc(null); }} location={editLoc} onSaved={() => load(1)} />}
      <AlertDialog open={!!deleteLoc} onOpenChange={() => setDeleteLoc(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete location?</AlertDialogTitle><AlertDialogDescription>"{deleteLoc?.name}" will be permanently removed.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className="bg-destructive text-white" onClick={handleDelete}>Delete</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
