import { useState } from "react";
import { Car, Plus, Search, Filter, Edit, Trash2, CheckCircle, XCircle, X, Image as ImageIcon, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const STATUS_STYLES: Record<string, string> = {
  Available: "bg-green-50 text-green-700 border-green-200",
  Inactive: "bg-red-50 text-red-600 border-red-200",
};

const EMPTY_CAR = {
  name: "", brand: "", category: "Luxury", year: new Date().getFullYear(),
  fuelType: "Petrol", transmission: "Automatic", seats: 5, doors: 4,
  color: "", location: "", badge: "",
  pricePerDay: "", securityDeposit: "10000",
  engine: "", power: "", acceleration: "", topSpeed: "", driveType: "",
  fuelTank: "", mileageKmpl: "", mileageLimit: 300,
  description: "", isAvailable: true, isPopular: false,
  images: [] as string[], videoUrl: "", features: [] as string[],
};

// ─── Section Toggle ───────────────────────────────────────────────────────────
function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button type="button" onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors text-left">
        <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && <div className="p-4 space-y-4">{children}</div>}
    </div>
  );
}

// ─── Image URL Manager ────────────────────────────────────────────────────────
function ImageManager({ images, onChange }: { images: string[]; onChange: (imgs: string[]) => void }) {
  const [newUrl, setNewUrl] = useState("");
  const add = () => {
    const url = newUrl.trim();
    if (!url) return;
    onChange([...images, url]);
    setNewUrl("");
  };
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input placeholder="https://... image URL" value={newUrl} onChange={e => setNewUrl(e.target.value)}
          onKeyDown={e => e.key === "Enter" && (e.preventDefault(), add())} className="h-9 text-sm" />
        <Button type="button" onClick={add} size="sm" variant="outline" className="shrink-0">Add</Button>
      </div>
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((url, i) => (
            <div key={i} className="relative group">
              <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                {url ? (
                  <img src={url} alt={`Image ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer"
                    onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-6 h-6 text-gray-300" /></div>
                )}
              </div>
              <button type="button" onClick={() => onChange(images.filter((_, j) => j !== i))}
                className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="w-3 h-3" />
              </button>
              <p className="text-[10px] text-gray-400 mt-1 truncate">{i === 0 ? "🖼️ Cover" : `Image ${i + 1}`}</p>
            </div>
          ))}
        </div>
      )}
      {images.length === 0 && (
        <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-100 rounded-lg text-xs text-amber-700">
          <ImageIcon className="w-4 h-4 shrink-0" /> Paste image URLs above. First image will be the cover photo.
        </div>
      )}
    </div>
  );
}

// ─── Features Manager ─────────────────────────────────────────────────────────
function FeaturesManager({ features, onChange }: { features: string[]; onChange: (f: string[]) => void }) {
  const [newFeat, setNewFeat] = useState("");
  const add = () => {
    const f = newFeat.trim();
    if (!f || features.includes(f)) return;
    onChange([...features, f]);
    setNewFeat("");
  };
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input placeholder="e.g. Panoramic Sunroof, Apple CarPlay..." value={newFeat}
          onChange={e => setNewFeat(e.target.value)}
          onKeyDown={e => e.key === "Enter" && (e.preventDefault(), add())}
          className="h-9 text-sm" />
        <Button type="button" onClick={add} size="sm" variant="outline" className="shrink-0">Add</Button>
      </div>
      {features.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {features.map((f, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/8 text-primary border border-primary/20 rounded-full text-xs font-medium">
              {f}
              <button type="button" onClick={() => onChange(features.filter((_, j) => j !== i))} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Car Form Modal ───────────────────────────────────────────────────────────
function CarFormModal({ open, onClose, car, onSaved }: any) {
  const { toast } = useToast();
  const isEdit = !!car?.id;

  const initForm = () => ({
    ...EMPTY_CAR,
    ...(car ?? {}),
    pricePerDay: car?.pricePerDay ? String(car.pricePerDay) : "",
    securityDeposit: car?.securityDeposit ? String(car.securityDeposit) : "10000",
    images: Array.isArray(car?.images) ? car.images : [],
    features: Array.isArray(car?.features) ? car.features : [],
  });

  const [form, setForm] = useState<any>(initForm);
  const [saving, setSaving] = useState(false);

  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.name || !form.brand || !form.pricePerDay) {
      toast({ title: "Required fields missing", description: "Name, Brand, and Price are required.", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        pricePerDay: Number(form.pricePerDay),
        securityDeposit: Number(form.securityDeposit || 10000),
        seats: Number(form.seats || 5),
        doors: Number(form.doors || 4),
        mileageLimit: form.mileageLimit ? Number(form.mileageLimit) : null,
        year: form.year ? Number(form.year) : null,
      };
      if (isEdit) {
        await adminFetch(`/admin/cars/${car.id}`, { method: "PATCH", body: JSON.stringify(payload) });
        toast({ title: "✅ Car updated successfully!" });
      } else {
        await adminFetch("/admin/cars", { method: "POST", body: JSON.stringify(payload) });
        toast({ title: "✅ Car added to fleet!" });
      }
      onSaved();
      onClose();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const field = (label: string, key: string, opts?: { type?: string; placeholder?: string; span?: boolean }) => (
    <div key={key} className={opts?.span ? "col-span-2" : ""}>
      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">{label}</label>
      <Input type={opts?.type ?? "text"} placeholder={opts?.placeholder ?? ""}
        value={form[key] ?? ""}
        onChange={e => set(key, opts?.type === "number" ? (e.target.value === "" ? "" : Number(e.target.value)) : e.target.value)}
        className="h-9 text-sm" />
    </div>
  );

  const select = (label: string, key: string, options: string[]) => (
    <div key={key}>
      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">{label}</label>
      <select className="w-full h-9 border border-input rounded-md px-3 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
        value={form[key] ?? ""} onChange={e => set(key, e.target.value)}>
        <option value="">— Select —</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">{isEdit ? `Edit — ${car?.name}` : "Add New Car"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* ── Basic Info ── */}
          <Section title="Basic Information">
            <div className="grid grid-cols-2 gap-3">
              {field("Car Name *", "name", { placeholder: "e.g. BMW 5 Series" })}
              {field("Brand *", "brand", { placeholder: "e.g. BMW" })}
              {select("Category", "category", ["Luxury", "SUV", "Sedan", "Sports", "Electric", "Off Road", "Hatchback", "Convertible"])}
              {field("Year", "year", { type: "number", placeholder: String(new Date().getFullYear()) })}
              {select("Fuel Type", "fuelType", ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"])}
              {select("Transmission", "transmission", ["Automatic", "Manual", "Semi-Automatic"])}
              {field("Seats", "seats", { type: "number", placeholder: "5" })}
              {field("Doors", "doors", { type: "number", placeholder: "4" })}
              {field("Color", "color", { placeholder: "e.g. Midnight Blue" })}
              {field("Location", "location", { placeholder: "e.g. Mumbai" })}
              {select("Badge", "badge", ["", "Popular", "New", "Hot", "Featured", "Electric", "Coming Soon"])}
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-gray-600 block">Description</label>
                <textarea rows={3} placeholder="Describe this car — performance, heritage, experience..."
                  value={form.description ?? ""}
                  onChange={e => set("description", e.target.value)}
                  className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" />
              </div>
              <div className="col-span-2 flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" checked={form.isAvailable}
                    onChange={e => set("isAvailable", e.target.checked)} className="w-4 h-4 accent-primary" />
                  <span className="text-sm font-medium text-gray-700">Available for booking</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" checked={form.isPopular}
                    onChange={e => set("isPopular", e.target.checked)} className="w-4 h-4 accent-primary" />
                  <span className="text-sm font-medium text-gray-700">Mark as Popular</span>
                </label>
              </div>
            </div>
          </Section>

          {/* ── Pricing & Deposit ── */}
          <Section title="Pricing & Security Deposit">
            <div className="grid grid-cols-2 gap-3">
              {field("Price Per Day (₹) *", "pricePerDay", { type: "number", placeholder: "6500" })}
              {field("Security Deposit (₹)", "securityDeposit", { type: "number", placeholder: "10000" })}
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 text-xs text-amber-800">
              Security deposit is car-specific, refundable at vehicle return. Shown to customers on car detail and booking pages.
            </div>
          </Section>

          {/* ── Images & Media ── */}
          <Section title="Images & Media">
            <ImageManager images={form.images} onChange={imgs => set("images", imgs)} />
            <div className="pt-2 border-t border-gray-100">
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Video URL (optional)</label>
              <Input placeholder="https://youtube.com/watch?v=... or mp4 link"
                value={form.videoUrl ?? ""} onChange={e => set("videoUrl", e.target.value)} className="h-9 text-sm" />
            </div>
          </Section>

          {/* ── Specifications ── */}
          <Section title="Technical Specifications" defaultOpen={false}>
            <div className="grid grid-cols-2 gap-3">
              {field("Engine", "engine", { placeholder: "e.g. 3.0L Twin-Turbo Flat-6" })}
              {field("Power", "power", { placeholder: "e.g. 450 HP" })}
              {field("0–100 km/h", "acceleration", { placeholder: "e.g. 3.5 sec" })}
              {field("Top Speed", "topSpeed", { placeholder: "e.g. 308 km/h" })}
              {field("Drive Type", "driveType", { placeholder: "e.g. Rear-Wheel Drive" })}
              {field("Fuel Tank", "fuelTank", { placeholder: "e.g. 64 Litres" })}
              {field("Fuel Efficiency", "mileageKmpl", { placeholder: "e.g. 12 km/l" })}
              {field("Daily Mileage Limit (km)", "mileageLimit", { type: "number", placeholder: "300" })}
            </div>
          </Section>

          {/* ── Features ── */}
          <Section title="Features & Amenities" defaultOpen={false}>
            <FeaturesManager features={form.features} onChange={f => set("features", f)} />
          </Section>
        </div>

        <DialogFooter className="pt-2 border-t border-gray-100">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground" onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Save Changes" : "Add Car"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Fleet Management Page ────────────────────────────────────────────────────
export default function FleetManagement() {
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [addModal, setAddModal] = useState(false);
  const [editCar, setEditCar] = useState<any>(null);
  const [deleteCar, setDeleteCar] = useState<any>(null);
  const { toast } = useToast();

  const { data: cars, total, pages, page, loading, load } = useAdminList("/admin/cars", {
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
            <a href="/admin" className="hover:text-primary">Home</a> <span>›</span>
            <span className="text-gray-600">Fleet Management</span>
          </nav>
        </div>
        <Button className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2 shrink-0" onClick={() => setAddModal(true)}>
          <Plus className="w-4 h-4" /> Add New Car
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Cars",   value: total,                                              icon: Car,          color: "text-primary" },
          { label: "Available",    value: cars.filter((c: any) => c.isAvailable).length,     icon: CheckCircle,  color: "text-green-600" },
          { label: "Unavailable",  value: cars.filter((c: any) => !c.isAvailable).length,    icon: XCircle,      color: "text-red-500" },
          { label: "Brands",       value: [...new Set(cars.map((c: any) => c.brand))].length, icon: Filter,      color: "text-blue-600" },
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
          <Input placeholder="Search by car name or brand..."
            className="pl-10 h-10" value={search}
            onChange={e => { setSearch(e.target.value); load(1, { search: e.target.value }); }} />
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
                {["Car", "Brand", "Category", "Specs", "Price/Day", "Security Deposit", "Status", "Actions"].map(h => (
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
                      <div className="w-16 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                        {car.images?.[0] ? (
                          <img src={car.images[0]} alt={car.name} className="w-full h-full object-cover"
                            referrerPolicy="no-referrer" onError={e => { (e.target as HTMLImageElement).style.display="none"; }} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Car className="w-4 h-4 text-gray-300" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{car.name}</p>
                        <p className="text-xs text-gray-400">{car.year ?? "—"} · {car.color ?? car.fuelType}</p>
                        {car.badge && (
                          <span className="text-[10px] font-bold bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">{car.badge}</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 font-medium">{car.brand}</td>
                  <td className="px-4 py-3 text-gray-500">{car.category}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    <div>{car.seats} seats · {car.transmission}</div>
                    <div>{car.fuelType}{car.power ? ` · ${car.power}` : ""}</div>
                  </td>
                  <td className="px-4 py-3 font-bold text-gray-800">₹{Number(car.pricePerDay).toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">₹{Number(car.securityDeposit ?? 10000).toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[getStatus(car)]}`}>
                      {getStatus(car)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setEditCar(car)}
                        className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors" title="Edit car">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setDeleteCar(car)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors" title="Delete car">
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
                <button key={p} onClick={() => load(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {(addModal || editCar) && (
        <CarFormModal
          open={true}
          car={editCar}
          onClose={() => { setAddModal(false); setEditCar(null); }}
          onSaved={() => load(page)}
        />
      )}
      <AlertDialog open={!!deleteCar} onOpenChange={() => setDeleteCar(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deleteCar?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The car will be permanently removed from the fleet.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive text-white hover:bg-destructive/90" onClick={handleDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
