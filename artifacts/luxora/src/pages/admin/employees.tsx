import { useState } from "react";
import { UserCog, Plus, Search, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const ROLES = ["Fleet Manager","Booking Manager","Customer Support","Sales Executive","Accountant","Editor","IT Support"];
const DEPARTMENTS = ["Operations","Sales","Finance","Marketing","Technology","Support"];
const EMPTY = { name: "", email: "", phone: "", role: "Fleet Manager", department: "Operations", status: "active", salary: "" };

function EmployeeModal({ open, onClose, employee, onSaved }: any) {
  const { toast } = useToast();
  const [form, setForm] = useState(employee ?? EMPTY);
  const [saving, setSaving] = useState(false);
  const isEdit = !!employee?.id;
  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.name || !form.email) { toast({ title: "Name and email required", variant: "destructive" }); return; }
    setSaving(true);
    try {
      if (isEdit) { await adminFetch(`/admin/employees/${employee.id}`, { method: "PATCH", body: JSON.stringify(form) }); toast({ title: "Employee updated!" }); }
      else { await adminFetch("/admin/employees", { method: "POST", body: JSON.stringify(form) }); toast({ title: "Employee added!" }); }
      onSaved(); onClose();
    } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setSaving(false); }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle className="font-serif">{isEdit ? "Edit Employee" : "Add Employee"}</DialogTitle></DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-2">
          {[{ label: "Full Name *", key: "name", placeholder: "John Doe" }, { label: "Email *", key: "email", placeholder: "john@luxora.in" }, { label: "Phone", key: "phone", placeholder: "+91 98765 43210" }, { label: "Salary (₹)", key: "salary", placeholder: "50000", type: "number" }].map(({ label, key, placeholder, type }) => (
            <div key={key} className="space-y-1.5"><label className="text-sm font-medium text-gray-700">{label}</label>
              <Input type={type ?? "text"} placeholder={placeholder} value={(form as any)[key] ?? ""} onChange={e => set(key, e.target.value)} className="h-10" /></div>
          ))}
          {[{ label: "Role", key: "role", options: ROLES }, { label: "Department", key: "department", options: DEPARTMENTS }, { label: "Status", key: "status", options: ["active", "inactive"] }].map(({ label, key, options }) => (
            <div key={key} className="space-y-1.5"><label className="text-sm font-medium text-gray-700">{label}</label>
              <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background capitalize" value={(form as any)[key]} onChange={e => set(key, e.target.value)}>
                {options.map(o => <option key={o} className="capitalize">{o}</option>)}
              </select></div>
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground" onClick={handleSave} disabled={saving}>{saving ? "Saving…" : isEdit ? "Save Changes" : "Add Employee"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function EmployeesManagement() {
  const [search, setSearch] = useState("");
  const [addModal, setAddModal] = useState(false);
  const [editEmp, setEditEmp] = useState<any>(null);
  const [deleteEmp, setDeleteEmp] = useState<any>(null);
  const { toast } = useToast();
  const { data: employees, total, loading, load } = useAdminList("/admin/employees");

  const filtered = employees.filter(e => !search || e.name?.toLowerCase().includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase()) || e.role?.toLowerCase().includes(search.toLowerCase()));

  const handleDelete = async () => {
    try { await adminFetch(`/admin/employees/${deleteEmp.id}`, { method: "DELETE" }); toast({ title: "Employee removed" }); load(1); }
    catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setDeleteEmp(null); }
  };

  const activeCount = employees.filter(e => e.status === "active").length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Employees</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Employees</nav></div>
        <Button className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2" onClick={() => setAddModal(true)}><Plus className="w-4 h-4" /> Add Employee</Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[{ label: "Total Employees", value: total, color: "text-gray-800" }, { label: "Active", value: activeCount, color: "text-green-600" }, { label: "Inactive", value: total - activeCount, color: "text-red-500" }, { label: "Departments", value: [...new Set(employees.map(e => e.department))].length, color: "text-blue-600" }].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4"><p className="text-xs font-medium text-gray-500 mb-1">{s.label}</p><p className={`text-2xl font-black ${s.color}`}>{s.value}</p></div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search employees..." className="pl-10 h-10" value={search} onChange={e => setSearch(e.target.value)} /></div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 bg-gray-50">
              {["Employee","Email","Phone","Role","Department","Status","Joined","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? [1,2,3,4].map(i => <tr key={i} className="animate-pulse">{[...Array(8)].map((_,j) => <td key={j} className="px-4 py-4"><div className="h-4 bg-gray-100 rounded" /></td>)}</tr>) :
              filtered.length === 0 ? <tr><td colSpan={8} className="text-center py-16 text-gray-400"><UserCog className="w-10 h-10 mx-auto mb-2 opacity-40" /><p>No employees found{employees.length === 0 ? " — add your first employee!" : ""}</p></td></tr> :
              filtered.map((e: any) => (
                <tr key={e.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">{e.name.slice(0,2).toUpperCase()}</div>
                      <p className="font-semibold text-gray-800 text-sm">{e.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-gray-500 text-xs">{e.email}</td>
                  <td className="px-4 py-4 text-gray-500 text-xs">{e.phone ?? "—"}</td>
                  <td className="px-4 py-4"><span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{e.role}</span></td>
                  <td className="px-4 py-4 text-gray-500 text-xs">{e.department}</td>
                  <td className="px-4 py-4"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${e.status === "active" ? "bg-green-50 text-green-700 border-green-200" : "bg-gray-50 text-gray-500 border-gray-200"}`}>{e.status}</span></td>
                  <td className="px-4 py-4 text-gray-400 text-xs">{new Date(e.joinedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setEditEmp(e)} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary"><Edit className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteEmp(e)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {(addModal || editEmp) && <EmployeeModal open onClose={() => { setAddModal(false); setEditEmp(null); }} employee={editEmp} onSaved={() => load(1)} />}
      <AlertDialog open={!!deleteEmp} onOpenChange={() => setDeleteEmp(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Remove {deleteEmp?.name}?</AlertDialogTitle><AlertDialogDescription>This will remove the employee from the system.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className="bg-destructive text-white" onClick={handleDelete}>Remove</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
