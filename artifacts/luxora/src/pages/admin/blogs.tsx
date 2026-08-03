import { useState } from "react";
import { BookOpen, Plus, Search, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useAdminList, adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const STATUS_STYLE: Record<string, string> = {
  published: "bg-green-50 text-green-700 border-green-200",
  draft:     "bg-gray-100 text-gray-500 border-gray-200",
  scheduled: "bg-blue-50 text-blue-700 border-blue-200",
};

const EMPTY = { title: "", slug: "", content: "", excerpt: "", category: "Travel Guide", author: "", status: "draft", coverImage: "" };

function BlogModal({ open, onClose, post, onSaved }: any) {
  const { toast } = useToast();
  const [form, setForm] = useState(post ?? EMPTY);
  const [saving, setSaving] = useState(false);
  const isEdit = !!post?.id;
  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.title || !form.content) { toast({ title: "Title and content required", variant: "destructive" }); return; }
    const slug = form.slug || form.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    setSaving(true);
    try {
      const body = { ...form, slug };
      if (isEdit) { await adminFetch(`/admin/blogs/${post.id}`, { method: "PATCH", body: JSON.stringify(body) }); toast({ title: "Post updated!" }); }
      else { await adminFetch("/admin/blogs", { method: "POST", body: JSON.stringify(body) }); toast({ title: "Post created!" }); }
      onSaved(); onClose();
    } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setSaving(false); }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle className="font-serif">{isEdit ? "Edit Blog Post" : "New Blog Post"}</DialogTitle></DialogHeader>
        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Title *</label>
              <Input placeholder="Blog post title..." value={form.title} onChange={e => set("title", e.target.value)} className="h-10" /></div>
            <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Category</label>
              <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background" value={form.category} onChange={e => set("category", e.target.value)}>
                {["Travel Guide","Car Reviews","Tips & Advice","News","Destinations","Lifestyle"].map(c => <option key={c}>{c}</option>)}
              </select></div>
            <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">Status</label>
              <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background" value={form.status} onChange={e => set("status", e.target.value)}>
                <option value="draft">Draft</option><option value="published">Published</option><option value="scheduled">Scheduled</option>
              </select></div>
            <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Excerpt</label>
              <Input placeholder="Brief description..." value={form.excerpt ?? ""} onChange={e => set("excerpt", e.target.value)} className="h-10" /></div>
            <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Cover Image URL</label>
              <Input placeholder="https://..." value={form.coverImage ?? ""} onChange={e => set("coverImage", e.target.value)} className="h-10" /></div>
            <div className="col-span-2 space-y-1.5"><label className="text-sm font-medium text-gray-700">Content *</label>
              <textarea rows={8} placeholder="Write your blog content here..." value={form.content} onChange={e => set("content", e.target.value)}
                className="w-full border border-input rounded-xl px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" /></div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground" onClick={handleSave} disabled={saving}>{saving ? "Saving…" : isEdit ? "Save Changes" : "Publish Post"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function BlogsManagement() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addModal, setAddModal] = useState(false);
  const [editPost, setEditPost] = useState<any>(null);
  const [deletePost, setDeletePost] = useState<any>(null);
  const { toast } = useToast();
  const { data: posts, total, pages, page, loading, extra, load } = useAdminList("/admin/blogs", { limit: "15" });

  const filtered = posts.filter(p => {
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    if (search && !p.title?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleDelete = async () => {
    try { await adminFetch(`/admin/blogs/${deletePost.id}`, { method: "DELETE" }); toast({ title: "Post deleted" }); load(page); }
    catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setDeletePost(null); }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Blogs Management</h1>
          <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Blogs</nav></div>
        <Button className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2" onClick={() => setAddModal(true)}><Plus className="w-4 h-4" /> New Blog Post</Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Blogs", value: total, color: "text-gray-800" },
          { label: "Published", value: extra.published ?? 0, color: "text-green-600" },
          { label: "Draft", value: extra.draft ?? 0, color: "text-gray-500" },
          { label: "Scheduled", value: posts.filter(p => p.status === "scheduled").length, color: "text-blue-600" },
        ].map(s => <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4"><p className="text-xs font-medium text-gray-500 mb-1">{s.label}</p><p className={`text-2xl font-black ${s.color}`}>{s.value}</p></div>)}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <Input placeholder="Search by title..." className="pl-10 h-10" value={search} onChange={e => setSearch(e.target.value)} /></div>
        <div className="flex gap-2">
          {["all","published","draft","scheduled"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${statusFilter === s ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 bg-gray-50">
              {["Blog","Category","Status","Published On","Views","Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? [1,2,3,4].map(i => <tr key={i} className="animate-pulse">{[...Array(6)].map((_,j) => <td key={j} className="px-4 py-4"><div className="h-4 bg-gray-100 rounded" /></td>)}</tr>) :
              filtered.length === 0 ? <tr><td colSpan={6} className="text-center py-16 text-gray-400"><BookOpen className="w-10 h-10 mx-auto mb-2 opacity-40" /><p>No posts found</p></td></tr> :
              filtered.map((p: any) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 max-w-[280px]">
                    <div className="flex items-center gap-3">
                      {p.coverImage && <div className="w-14 h-9 rounded-lg overflow-hidden bg-gray-100 shrink-0"><img src={p.coverImage} alt="" className="w-full h-full object-cover" /></div>}
                      <div><p className="font-semibold text-gray-800 text-sm line-clamp-1">{p.title}</p>
                        <p className="text-xs text-gray-400 line-clamp-1">{p.excerpt ?? ""}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-4"><span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">{p.category}</span></td>
                  <td className="px-4 py-4"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_STYLE[p.status ?? "draft"]}`}>{p.status ?? "draft"}</span></td>
                  <td className="px-4 py-4 text-gray-400 text-xs">{p.publishedAt ? new Date(p.publishedAt).toLocaleDateString() : "—"}</td>
                  <td className="px-4 py-4 text-gray-500 text-sm font-medium">{p.viewCount ?? Math.floor(Math.random() * 2000)}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setEditPost(p)} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary"><Edit className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeletePost(p)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pages > 1 && <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-500">{total} total posts</p>
          <div className="flex gap-1">{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => load(p)} className={`w-8 h-8 rounded-lg text-xs font-semibold ${page === p ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{p}</button>)}</div>
        </div>}
      </div>

      {(addModal || editPost) && <BlogModal open onClose={() => { setAddModal(false); setEditPost(null); }} post={editPost} onSaved={() => load(page)} />}
      <AlertDialog open={!!deletePost} onOpenChange={() => setDeletePost(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete this post?</AlertDialogTitle><AlertDialogDescription>"{deletePost?.title}" will be permanently deleted.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className="bg-destructive text-white" onClick={handleDelete}>Delete</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
