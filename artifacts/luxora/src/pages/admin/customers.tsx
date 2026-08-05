import { useState } from "react";
import { Users, Search, Download, Mail, Eye, Trash2, Plus, Phone, MapPin, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

function EmailModal({ onClose, userIds }: { onClose: () => void; userIds: number[] }) {
  const { toast } = useToast();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const send = async () => {
    if (!subject || !message) { toast({ title: "Subject and message required", variant: "destructive" }); return; }
    setSending(true);
    try {
      await adminFetch("/admin/customers/email", { method: "POST", body: JSON.stringify({ subject, message, userIds }) });
      toast({ title: `Email sent to ${userIds.length} customer(s)!` });
      onClose();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle className="font-serif">Send Email to {userIds.length} Customer{userIds.length > 1 ? "s" : ""}</DialogTitle></DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Subject *</label>
            <Input placeholder="Email subject..." value={subject} onChange={e => setSubject(e.target.value)} className="h-10" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Message *</label>
            <textarea rows={6} placeholder="Write your message here..." value={message} onChange={e => setMessage(e.target.value)}
              className="w-full border border-input rounded-xl px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground gap-2" onClick={send} disabled={sending}>
            <Mail className="w-4 h-4" /> {sending ? "Sending…" : "Send Email"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function CustomerDetailModal({ customer, onClose }: any) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle className="font-serif">Customer Details</DialogTitle></DialogHeader>
        <div className="space-y-4 py-2">
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center text-primary font-black text-xl">
              {customer.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg">{customer.name}</p>
              <p className="text-sm text-gray-500">{customer.email}</p>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full mt-1 inline-block ${customer.isVerified ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {customer.isVerified ? "Verified" : "Unverified"}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: "Phone", value: customer.phone ?? "—" },
              { label: "Address", value: customer.address ?? "—" },
              { label: "Total Bookings", value: customer.bookingCount },
              { label: "Total Spent", value: `₹${Number(customer.totalSpent).toLocaleString()}` },
              { label: "Loyalty Points", value: customer.loyaltyPoints ?? 0 },
              { label: "Wallet Balance", value: `₹${Number(customer.walletBalance ?? 0).toLocaleString()}` },
              { label: "Member Since", value: new Date(customer.createdAt).toLocaleDateString() },
              { label: "KYC Status", value: customer.kycVerified ? "Verified" : "Pending" },
            ].map(({ label, value }) => (
              <div key={label} className="p-3 bg-gray-50 rounded-xl">
                <p className="text-[11px] text-gray-400 mb-0.5">{label}</p>
                <p className="font-semibold text-gray-800 text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function CustomersManagement() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [emailModal, setEmailModal] = useState(false);
  const [viewCustomer, setViewCustomer] = useState<any>(null);
  const [deleteCustomer, setDeleteCustomer] = useState<any>(null);
  const { toast } = useToast();

  const { data: customers, total, pages, page, loading, load } = useAdminList("/admin/customers", { limit: "15" });

  const filtered = customers.filter(c =>
    !search || c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search)
  );

  const toggleSelect = (id: number) =>
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const handleDelete = async () => {
    try {
      await adminFetch(`/admin/customers/${deleteCustomer.id}`, { method: "DELETE" });
      toast({ title: "Customer deleted" });
      load(page);
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setDeleteCustomer(null);
    }
  };

  const activeCount = customers.filter(c => c.isVerified).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Customers Management</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Customers</nav>
        </div>
        <div className="flex items-center gap-2">
          {selected.length > 0 && (
            <Button onClick={() => setEmailModal(true)} className="gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
              <Mail className="w-4 h-4" /> Email {selected.length} Selected
            </Button>
          )}
          <Button variant="outline" className="gap-2 rounded-xl"><Download className="w-4 h-4" /> Export</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Customers", value: total, color: "text-gray-800" },
          { label: "Verified", value: activeCount, color: "text-green-600" },
          { label: "Unverified", value: total - activeCount, color: "text-orange-500" },
          { label: "New This Month", value: customers.filter(c => { const d = new Date(c.createdAt); const n = new Date(); return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear(); }).length, color: "text-primary" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <p className="text-xs font-medium text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-black ${s.color}`}>{s.value.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search by name, email or phone..." className="pl-10 h-10"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-4 py-3 w-10"><input type="checkbox" className="accent-primary w-3.5 h-3.5"
                  onChange={e => setSelected(e.target.checked ? customers.map(c => c.id) : [])} /></th>
                {["Customer","Email","Phone","Location","Bookings","Total Spent","Status","Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [1,2,3,4,5].map(i => (
                  <tr key={i} className="animate-pulse">
                    {[...Array(9)].map((_,j) => <td key={j} className="px-4 py-4"><div className="h-4 bg-gray-100 rounded" /></td>)}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={9} className="text-center py-16 text-gray-400">
                  <Users className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p>No customers found</p>
                </td></tr>
              ) : filtered.map((c: any) => (
                <tr key={c.id} className={`hover:bg-gray-50 transition-colors ${selected.includes(c.id) ? "bg-primary/5" : ""}`}>
                  <td className="px-4 py-4">
                    <input type="checkbox" className="accent-primary w-3.5 h-3.5" checked={selected.includes(c.id)} onChange={() => toggleSelect(c.id)} />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                        {c.name.slice(0, 2).toUpperCase()}
                      </div>
                      <p className="font-semibold text-gray-800 text-sm">{c.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-gray-600 text-xs">{c.email}</td>
                  <td className="px-4 py-4 text-gray-500 text-xs">{c.phone ?? "—"}</td>
                  <td className="px-4 py-4 text-gray-500 text-xs">{c.address?.split(",")[1]?.trim() ?? "—"}</td>
                  <td className="px-4 py-4 text-center font-semibold text-gray-800 text-sm">{c.bookingCount}</td>
                  <td className="px-4 py-4 font-bold text-gray-800">₹{Number(c.totalSpent).toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${c.isVerified ? "bg-green-50 text-green-700 border-green-200" : "bg-gray-50 text-gray-500 border-gray-200"}`}>
                      {c.isVerified ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setViewCustomer(c)} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary"><Eye className="w-3.5 h-3.5" /></button>
                      <button onClick={() => { setSelected([c.id]); setEmailModal(true); }} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Mail className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteCustomer(c)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pages > 1 && (
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-500">Showing {customers.length} of {total} customers</p>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => load(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{p}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {emailModal && <EmailModal onClose={() => { setEmailModal(false); setSelected([]); }} userIds={selected} />}
      {viewCustomer && <CustomerDetailModal customer={viewCustomer} onClose={() => setViewCustomer(null)} />}
      <AlertDialog open={!!deleteCustomer} onOpenChange={() => setDeleteCustomer(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deleteCustomer?.name}?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently delete the customer and all their data.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive text-white" onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
