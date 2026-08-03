import { useState } from "react";
import { Shield, Plus, Edit, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const MODULES = ["Dashboard","Fleet Management","Bookings","Customers","Payments","Reports & Analytics","Offers & Coupons","Locations","Reviews","Blogs","Employees","Roles & Permissions","Settings","System Logs"];
const ACTIONS = ["View","Create","Edit","Delete","Export"];
const DEFAULT_PERMS = Object.fromEntries(MODULES.map(m => [m, Object.fromEntries(ACTIONS.map(a => [a, false]))]));
const EMPTY = { name: "", description: "", status: "active", isSystem: false, permissions: JSON.stringify(DEFAULT_PERMS) };

function RoleModal({ open, onClose, role, onSaved }: any) {
  const { toast } = useToast();
  const initPerms = () => {
    try { return role?.permissions ? JSON.parse(role.permissions) : DEFAULT_PERMS; }
    catch { return DEFAULT_PERMS; }
  };
  const [form, setForm] = useState(role ? { ...role } : EMPTY);
  const [perms, setPerms] = useState<Record<string, Record<string, boolean>>>(initPerms);
  const [saving, setSaving] = useState(false);
  const isEdit = !!role?.id;

  const togglePerm = (module: string, action: string) => {
    setPerms(p => ({ ...p, [module]: { ...p[module], [action]: !p[module]?.[action] } }));
  };

  const handleSave = async () => {
    if (!form.name) { toast({ title: "Role name required", variant: "destructive" }); return; }
    setSaving(true);
    try {
      const body = { ...form, permissions: JSON.stringify(perms) };
      if (isEdit) { await adminFetch(`/admin/roles/${role.id}`, { method: "PATCH", body: JSON.stringify(body) }); toast({ title: "Role updated!" }); }
      else { await adminFetch("/admin/roles", { method: "POST", body: JSON.stringify(body) }); toast({ title: "Role created!" }); }
      onSaved(); onClose();
    } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setSaving(false); }
  };

  const enabledCount = Object.values(perms).flatMap(v => Object.values(v)).filter(Boolean).length;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle className="font-serif">{isEdit ? "Edit Role" : "Create New Role"}</DialogTitle></DialogHeader>
        <div className="space-y-5 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Role Name *</label>
              <Input placeholder="e.g. Fleet Manager" value={form.name} onChange={e => setForm((p: any) => ({ ...p, name: e.target.value }))} className="h-10" /></div>
            <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Status</label>
              <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background" value={form.status} onChange={e => setForm((p: any) => ({ ...p, status: e.target.value }))}>
                <option value="active">Active</option><option value="inactive">Inactive</option>
              </select></div>
            <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Description</label>
              <Input placeholder="Role description..." value={form.description ?? ""} onChange={e => setForm((p: any) => ({ ...p, description: e.target.value }))} className="h-10" /></div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-gray-700">Permissions <span className="text-primary font-bold">({enabledCount} enabled)</span></p>
              <div className="flex gap-2">
                <button onClick={() => { const all = Object.fromEntries(MODULES.map(m => [m, Object.fromEntries(ACTIONS.map(a => [a, true]))])); setPerms(all); }} className="text-xs text-primary hover:underline">Enable All</button>
                <span className="text-gray-300">|</span>
                <button onClick={() => setPerms({ ...DEFAULT_PERMS })} className="text-xs text-gray-500 hover:underline">Clear All</button>
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full text-xs">
                <thead><tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 w-[200px]">Module / Permission</th>
                  {ACTIONS.map(a => <th key={a} className="px-3 py-3 font-semibold text-gray-600 text-center">{a}</th>)}
                </tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {MODULES.map(m => (
                    <tr key={m} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-700">{m}</td>
                      {ACTIONS.map(a => (
                        <td key={a} className="px-3 py-3 text-center">
                          <button onClick={() => togglePerm(m, a)}
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center mx-auto transition-all ${perms[m]?.[a] ? "bg-primary border-primary" : "border-gray-300 hover:border-primary/50"}`}>
                            {perms[m]?.[a] && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground" onClick={handleSave} disabled={saving}>{saving ? "Saving…" : "Save Changes"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function RolesManagement() {
  const [addModal, setAddModal] = useState(false);
  const [editRole, setEditRole] = useState<any>(null);
  const [deleteRole, setDeleteRole] = useState<any>(null);
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const { toast } = useToast();
  const { data: roles, total, loading, load } = useAdminList("/admin/roles");

  const handleDelete = async () => {
    if (deleteRole.isSystem) { toast({ title: "Cannot delete system roles", variant: "destructive" }); setDeleteRole(null); return; }
    try { await adminFetch(`/admin/roles/${deleteRole.id}`, { method: "DELETE" }); toast({ title: "Role deleted" }); load(1); }
    catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setDeleteRole(null); }
  };

  const viewPerms = selectedRole ? (() => { try { return JSON.parse(selectedRole.permissions ?? "{}"); } catch { return {}; } })() : {};
  const enabledCount = Object.values(viewPerms).flatMap((v: any) => Object.values(v)).filter(Boolean).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Roles & Permissions</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Roles & Permissions</nav></div>
        <Button className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2" onClick={() => setAddModal(true)}><Plus className="w-4 h-4" /> Add New Role</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Roles List */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100"><h2 className="font-semibold text-gray-800">All Roles <span className="text-gray-400 font-normal text-sm">({total})</span></h2></div>
          <div className="divide-y divide-gray-50">
            {loading ? [1,2,3,4,5].map(i => <div key={i} className="p-4 animate-pulse"><div className="h-4 bg-gray-100 rounded w-32 mb-2" /><div className="h-3 bg-gray-100 rounded w-48" /></div>) :
            roles.length === 0 ? <div className="p-8 text-center text-gray-400"><Shield className="w-8 h-8 mx-auto mb-2 opacity-40" /><p className="text-sm">No roles yet</p></div> :
            roles.map((r: any) => (
              <div key={r.id} onClick={() => setSelectedRole(r)} className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${selectedRole?.id === r.id ? "bg-primary/5 border-l-2 border-primary" : ""}`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center"><Shield className="w-3.5 h-3.5 text-primary" /></div>
                    <p className="font-semibold text-gray-800 text-sm">{r.name}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={e => { e.stopPropagation(); setEditRole(r); }} className="p-1 rounded hover:bg-primary/10 text-primary"><Edit className="w-3 h-3" /></button>
                    {!r.isSystem && <button onClick={e => { e.stopPropagation(); setDeleteRole(r); }} className="p-1 rounded hover:bg-red-50 text-red-400"><Trash2 className="w-3 h-3" /></button>}
                  </div>
                </div>
                <p className="text-xs text-gray-400 pl-9">{r.description ?? "—"}</p>
                <div className="flex items-center gap-3 mt-2 pl-9">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${r.status === "active" ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>{r.status}</span>
                  {r.isSystem && <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">System</span>}
                  <span className="text-[10px] text-gray-400">{r.usersCount ?? 0} users</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions Matrix */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {selectedRole ? (
            <>
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-gray-800">Permissions: <span className="text-primary">{selectedRole.name}</span></h2>
                  <p className="text-xs text-gray-400 mt-0.5">{enabledCount} permissions enabled</p>
                </div>
                <button onClick={() => setEditRole(selectedRole)} className="px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20">Edit Permissions</button>
              </div>
              <div className="overflow-auto max-h-[600px]">
                <table className="w-full text-xs">
                  <thead className="sticky top-0 bg-gray-50 z-10"><tr className="border-b border-gray-200">
                    <th className="text-left px-4 py-3 font-semibold text-gray-600 w-[180px]">Module / Permission</th>
                    {ACTIONS.map(a => <th key={a} className="px-3 py-3 font-semibold text-gray-600 text-center">{a}</th>)}
                  </tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {MODULES.map(m => (
                      <tr key={m} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-700 text-xs">{m}</td>
                        {ACTIONS.map(a => (
                          <td key={a} className="px-3 py-3 text-center">
                            {viewPerms[m]?.[a] ? <div className="w-5 h-5 rounded bg-primary mx-auto flex items-center justify-center"><Check className="w-3 h-3 text-white" strokeWidth={3} /></div>
                              : <div className="w-5 h-5 rounded border-2 border-gray-200 mx-auto" />}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-80 text-gray-400">
              <Shield className="w-12 h-12 mb-3 opacity-30" />
              <p className="font-medium text-gray-500">Select a role</p>
              <p className="text-sm mt-1">Click on a role to view its permissions</p>
            </div>
          )}
        </div>
      </div>

      {(addModal || editRole) && <RoleModal open onClose={() => { setAddModal(false); setEditRole(null); }} role={editRole} onSaved={() => { load(1); setSelectedRole(null); }} />}
      <AlertDialog open={!!deleteRole} onOpenChange={() => setDeleteRole(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete role "{deleteRole?.name}"?</AlertDialogTitle><AlertDialogDescription>This will remove the role and unassign it from all users.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className="bg-destructive text-white" onClick={handleDelete}>Delete</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
