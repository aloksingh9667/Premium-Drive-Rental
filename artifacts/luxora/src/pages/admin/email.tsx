import { useState, useEffect } from "react";
import { Mail, Send, Users, Search, CheckSquare, Square, Filter, Loader2, CheckCircle2, AlertCircle, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/hooks/useAdminData";
import { useToast } from "@/hooks/use-toast";

const SEGMENTS = [
  { id: "all",      label: "All Customers",     desc: "Send to entire customer base" },
  { id: "active",   label: "Active Customers",   desc: "Customers with recent bookings" },
  { id: "inactive", label: "Inactive Customers", desc: "No bookings in 30+ days" },
  { id: "vip",      label: "VIP / High Spenders",desc: "Top 20% by total spend" },
  { id: "new",      label: "New Registrations",  desc: "Joined in the last 7 days" },
];

const TEMPLATES = [
  { id: "welcome",  label: "Welcome",     subject: "Welcome to Luxora Premium Self Drive 🚗", body: "Hi {{name}},\n\nWelcome to Luxora! We're thrilled to have you on board.\n\nExplore our premium fleet and enjoy your first booking with code WELCOME20 for 20% off.\n\nDrive in style,\nTeam Luxora" },
  { id: "promo",    label: "Promotion",   subject: "Exclusive Deal Just for You 🎉",         body: "Hi {{name}},\n\nWe have an exclusive offer waiting for you!\n\nBook any luxury car this weekend and get 25% off using code WEEKEND25.\n\nOffer valid till Sunday midnight.\n\nTeam Luxora" },
  { id: "reminder", label: "Reminder",    subject: "We Miss You! Come Back to Luxora 👋",   body: "Hi {{name}},\n\nIt's been a while since your last drive with us.\n\nWe've added exciting new cars to our fleet. Come back and use COMEBACK10 for 10% off your next booking.\n\nTeam Luxora" },
  { id: "custom",   label: "Custom",      subject: "",                                       body: "" },
];

export default function AdminEmail() {
  const { toast } = useToast();
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [segment, setSegment] = useState("all");
  const [template, setTemplate] = useState(TEMPLATES[0]);
  const [subject, setSubject] = useState(TEMPLATES[0].subject);
  const [body, setBody] = useState(TEMPLATES[0].body);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    adminFetch("/admin/customers?limit=100")
      .then((d: any) => setCustomers(d.data ?? []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = (id: number) =>
    setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const selectAll = () =>
    setSelected(filtered.length === selected.length ? [] : filtered.map(c => c.id));

  const pickTemplate = (t: typeof TEMPLATES[0]) => {
    setTemplate(t);
    setSubject(t.subject);
    setBody(t.body);
  };

  const handleSend = async () => {
    if (!subject.trim() || !body.trim()) {
      toast({ title: "Subject and message are required", variant: "destructive" }); return;
    }
    const recipients = selected.length > 0 ? selected : filtered.map(c => c.id);
    if (recipients.length === 0) {
      toast({ title: "No recipients selected", variant: "destructive" }); return;
    }
    setSending(true);
    try {
      await adminFetch("/admin/customers/email", {
        method: "POST",
        body: JSON.stringify({ subject, message: body, userIds: recipients }),
      });
      setSent(true);
      setSelected([]);
      toast({ title: `✅ Email queued for ${recipients.length} recipient(s)!` });
      setTimeout(() => setSent(false), 3000);
    } catch (e: any) {
      toast({ title: "Failed to send", description: e.message, variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  const recipientCount = selected.length > 0 ? selected.length : filtered.length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Email / CRM</h1>
        <nav className="text-xs text-gray-400 mt-1">
          <a href="/admin" className="hover:text-primary">Home</a> › Email & CRM
        </nav>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Customers", value: customers.length, color: "text-primary",    bg: "bg-primary/10" },
          { label: "Selected",        value: selected.length || "All",  color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Will Receive",    value: recipientCount,  color: "text-green-600", bg: "bg-green-50" },
          { label: "Templates",       value: TEMPLATES.length, color: "text-purple-600",bg: "bg-purple-50" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
              <Mail className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className={`font-black text-xl ${s.color}`}>{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Left — Compose */}
        <div className="lg:col-span-3 space-y-4">
          {/* Email Templates */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-semibold text-gray-800 text-base mb-4 flex items-center gap-2">
              <Tag className="w-4 h-4 text-primary" /> Email Templates
            </h2>
            <div className="flex gap-2 flex-wrap">
              {TEMPLATES.map(t => (
                <button key={t.id} onClick={() => pickTemplate(t)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-medium border transition-all ${
                    template.id === t.id
                      ? "bg-primary text-white border-primary"
                      : "border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                  }`}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Compose */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
            <h2 className="font-semibold text-gray-800 text-base flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" /> Compose Email
            </h2>

            {sent && (
              <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4" /> Email sent to {recipientCount} customer(s)!
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Subject *</label>
              <Input value={subject} onChange={e => setSubject(e.target.value)}
                placeholder="Email subject…" className="h-10" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Message *</label>
              <p className="text-xs text-gray-400">Use {"{{name}}"} to personalize with customer name</p>
              <textarea rows={10} value={body} onChange={e => setBody(e.target.value)}
                placeholder="Write your message here…"
                className="w-full border border-input rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 resize-y" />
            </div>

            {/* Segment selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" /> Send to Segment
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SEGMENTS.map(s => (
                  <button key={s.id} onClick={() => setSegment(s.id)}
                    className={`flex items-start gap-2 p-3 rounded-xl border text-left transition-all ${
                      segment === s.id
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-primary/40"
                    }`}>
                    <div className={`w-4 h-4 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center ${segment === s.id ? "border-primary" : "border-gray-300"}`}>
                      {segment === s.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{s.label}</p>
                      <p className="text-xs text-gray-400">{s.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <Button onClick={handleSend} disabled={sending || sent}
              className="w-full h-11 bg-primary hover:bg-accent text-white rounded-xl font-bold gap-2">
              {sending ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
              ) : (
                <><Send className="w-4 h-4" /> Send to {recipientCount} Customer{recipientCount !== 1 ? "s" : ""}</>
              )}
            </Button>
          </div>
        </div>

        {/* Right — Recipient List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 h-fit">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800 text-base flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" /> Recipients
            </h2>
            <button onClick={selectAll}
              className="text-xs font-semibold text-primary hover:underline">
              {selected.length === filtered.length && filtered.length > 0 ? "Deselect All" : "Select All"}
            </button>
          </div>

          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search customers…" value={search}
              onChange={e => setSearch(e.target.value)} className="pl-9 h-9 text-sm" />
          </div>

          <div className="space-y-1 max-h-[500px] overflow-y-auto pr-1">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-12 rounded-xl bg-gray-50 animate-pulse" />
              ))
            ) : filtered.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">No customers found</p>
            ) : (
              filtered.map(c => {
                const isSelected = selected.includes(c.id);
                return (
                  <button key={c.id} onClick={() => toggleSelect(c.id)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-all text-left ${
                      isSelected ? "bg-primary/5 border border-primary/20" : "hover:bg-gray-50 border border-transparent"
                    }`}>
                    {isSelected
                      ? <CheckSquare className="w-4 h-4 text-primary shrink-0" />
                      : <Square className="w-4 h-4 text-gray-300 shrink-0" />}
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                      {c.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{c.name}</p>
                      <p className="text-xs text-gray-400 truncate">{c.email}</p>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${c.isVerified ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {c.isVerified ? "Verified" : "—"}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {selected.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <span>{selected.length} selected</span>
              <button onClick={() => setSelected([])} className="text-destructive hover:underline font-medium">Clear</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
