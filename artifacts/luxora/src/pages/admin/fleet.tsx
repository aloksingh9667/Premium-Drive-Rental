import { useState } from "react";
import { Car, Plus, Search, Filter, Edit, Trash2, Eye, MoreHorizontal, CheckCircle, XCircle, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const STATUS_STYLES: Record<string, string> = {
  Available: "bg-green-50 text-green-700 border-green-200",
  Booked: "bg-blue-50 text-blue-700 border-blue-200",
  Maintenance: "bg-orange-50 text-orange-700 border-orange-200",
  Inactive: "bg-red-50 text-red-600 border-red-200",
};

const EMPTY_CAR = { name: "", brand: "", category: "Luxury", pricePerDay: "", year: new Date().getFullYear(), fuelType: "Petrol", transmission: "Automatic", seats: 5, location: "", description: "", isAvailable: true };

function CarFormModal({ open, onClose, car, onSaved }: any) {
  const { toast } = useToast();
  const [form, setForm] = useState(car ?? EMPTY_CAR);
  const [saving, setSaving] = useState(false);
  const isEdit = !!car?.id;

  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.name || !form.brand || !form.pricePerDay) {
      toast({ title: "Error", description: "Name, Brand, and Price are required", variant: "destructive" }); return;
    }
    setSaving(true);
    try {
      if (isEdit) {
        await adminFetch(`/admin/cars/${car.id}`, { method: "PATCH", body: JSON.stringify(form) });
        toast({ title: "Car updated!" });
      } else {
        await adminFetch("/admin/cars", { method: "POST", body: JSON.stringify(form) });
        toast({ title: "Car added!" });
      }
      onSaved();
      onClose();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">{isEdit ? "Edit Car" : "Add New Car"}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-2">
          {[
            { label: "Car Name *", key: "name", placeholder: "e.g. BMW X5" },
            { label: "Brand *", key: "brand", placeholder: "e.g. BMW" },
            { label: "Price / Day (₹) *", key: "pricePerDay", placeholder: "6500", type: "number" },
            { label: "Year", key: "year", placeholder: "2024", type: "number" },
            { label: "Location", key: "location", placeholder: "Mumbai" },
            { label: "Seats", key: "seats", placeholder: "5", type: "number" },
          ].map(({ label, key, placeholder, type }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <Input type={type ?? "text"} placeholder={placeholder} value={(form as any)[key] ?? ""}
                onChange={e => set(key, type === "number" ? Number(e.target.value) : e.target.value)}
                className="h-10" />
            </div>
          ))}
          {[
            { label: "Category", key: "category", options: ["Luxury", "SUV", "Sedan", "Sports", "Electric", "Off Road", "Hatchback"] },
            { label: "Fuel Type", key: "fuelType", options: ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"] },
            { label: "Transmission", key: "transmission", options: ["Automatic", "Manual"] },
          ].map(({ label, key, options }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
                value={(form as any)[key]} onChange={e => set(key, e.target.value)}>
                {options.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
          <div className="col-span-2 space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea rows={3} placeholder="Car description..." value={form.description ?? ""}
              onChange={e => set("description", e.target.value)}
              className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" />
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id="avail" checked={form.isAvailable}
              onChange={e => set("isAvailable", e.target.checked)} className="w-4 h-4 accent-primary" />
            <label htmlFor="avail" className="text-sm font-medium text-gray-700">Available for booking</label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground" onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Save Changes" : "Add Car"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function FleetManagement() {
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [addModal, setAddModal] = useState(false);
  const [editCar, setEditCar] = useState<any>(null);
  const [deleteCar, setDeleteCar] = useState<any>(null);
  const { toast } = useToast();

  const { data: cars, total, pages, page, loading, extra, load } = useAdminList("/admin/cars", {
    ...(brandFilter ? { brand: brandFilter } : {}),
    ...(statusFilter ? { status: statusFilter } : {}),
    ...(search ? { search } : {}),
    limit: "15",
  });

  const handleDelete = async () => {
    try {
      await adminFetch(`/admin/cars/${deleteCar.id}`, { method: "DELETE" });
      toast({ title: "Car deleted" });
      load(page);
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setDeleteCar(null);
    }
  };

  const getStatus = (car: any) => car.isAvailable ? "Available" : "Inactive";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Fleet Management</h1>
          <nav className="text-xs text-gray-400 mt-1 flex items-center gap-1">
            <a href="/admin" className="hover:text-primary">Home</a> <span>›</span> <span className="text-gray-600">Fleet Management</span>
          </nav>
        </div>
        <Button className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2 shrink-0" onClick={() => setAddModal(true)}>
          <Plus className="w-4 h-4" /> Add New Car
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Cars", value: total, icon: Car, color: "text-primary" },
          { label: "Available", value: cars.filter(c => c.isAvailable).length, icon: CheckCircle, color: "text-green-600" },
          { label: "Unavailable", value: cars.filter(c => !c.isAvailable).length, icon: XCircle, color: "text-red-500" },
          { label: "Brands", value: [...new Set(cars.map(c => c.brand))].length, icon: Filter, color: "text-blue-600" },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-gray-500">{s.label}</p>
                <Icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search by car name, brand..." className="pl-10 h-10"
            value={search} onChange={e => { setSearch(e.target.value); load(1, { search: e.target.value }); }} />
        </div>
        <select className="h-10 border border-input rounded-xl px-3 text-sm bg-background min-w-[140px]"
          value={statusFilter} onChange={e => { setStatusFilter(e.target.value); load(1, { status: e.target.value }); }}>
          <option value="">All Status</option>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Car", "Brand", "Category", "Fuel Type", "Year", "Price/Day", "Status", "Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [1,2,3,4,5].map(i => (
                  <tr key={i} className="animate-pulse">
                    {[...Array(8)].map((_, j) => (
                      <td key={j} className="px-4 py-4"><div className="h-4 bg-gray-100 rounded w-full max-w-[120px]" /></td>
                    ))}
                  </tr>
                ))
              ) : cars.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-16 text-gray-400">
                  <Car className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p className="font-medium">No cars found</p>
                </td></tr>
              ) : cars.map((car: any) => (
                <tr key={car.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-9 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                        {car.images?.[0] ? (
                          <img src={car.images[0]} alt={car.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center"><Car className="w-4 h-4 text-gray-300" /></div>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{car.name}</p>
                        <p className="text-xs text-gray-400">KA0{car.id}MH12{car.year?.toString().slice(-2)}34</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 font-medium">{car.brand}</td>
                  <td className="px-4 py-3 text-gray-500">{car.category}</td>
                  <td className="px-4 py-3 text-gray-500">{car.fuelType}</td>
                  <td className="px-4 py-3 text-gray-500">{car.year ?? "—"}</td>
                  <td className="px-4 py-3 font-bold text-gray-800">₹{Number(car.pricePerDay).toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[getStatus(car)]}`}>
                      {getStatus(car)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setEditCar(car)} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors" title="Edit">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setDeleteCar(car)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors" title="Delete">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-500">Showing {cars.length} of {total} cars</p>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => load(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{p}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {(addModal || editCar) && (
        <CarFormModal open={true} car={editCar} onClose={() => { setAddModal(false); setEditCar(null); }} onSaved={() => load(page)} />
      )}
      <AlertDialog open={!!deleteCar} onOpenChange={() => setDeleteCar(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deleteCar?.name}?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone. The car will be permanently removed from the fleet.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive text-white hover:bg-destructive/90" onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
