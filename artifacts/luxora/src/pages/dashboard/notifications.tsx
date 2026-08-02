import { useState, useEffect } from "react";
import { Bell, Calendar, Wallet, Tag, Shield, Star, MessageSquare, Trash2, CheckCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type NotifType = "booking" | "payment" | "offer" | "system" | "review" | "support";

interface Notif {
  id: number;
  type: NotifType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

const TYPE_CONFIG: Record<NotifType, { icon: typeof Bell; color: string; bg: string }> = {
  booking: { icon: Calendar,        color: "text-blue-600",   bg: "bg-blue-100" },
  payment: { icon: Wallet,          color: "text-green-600",  bg: "bg-green-100" },
  offer:   { icon: Tag,             color: "text-amber-600",  bg: "bg-amber-100" },
  system:  { icon: Shield,          color: "text-purple-600", bg: "bg-purple-100" },
  review:  { icon: Star,            color: "text-rose-600",   bg: "bg-rose-100" },
  support: { icon: MessageSquare,   color: "text-cyan-600",   bg: "bg-cyan-100" },
};

// Demo fallback shown before/if no DB notifications
const DEMO_NOTIFS: Notif[] = [
  { id: 1, type: "booking", title: "Booking Confirmed!", message: "Your BMW X5 booking on 28 Aug has been confirmed. Pickup at Delhi – Connaught Place.", isRead: false, createdAt: new Date(Date.now() - 2 * 60000).toISOString() },
  { id: 2, type: "offer",   title: "Weekend Special 🎉", message: "Get 20% off on all bookings this weekend. Use code WEEKEND25. Valid till 31 Aug.", isRead: false, createdAt: new Date(Date.now() - 60 * 60000).toISOString() },
  { id: 3, type: "payment", title: "Payment Successful", message: "₹28,996 paid via Razorpay. Wallet balance updated.", isRead: false, createdAt: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: 4, type: "review",  title: "Rate your recent drive", message: "You returned the Tesla Model 3 on 7 Jul. How was your experience?", isRead: true, createdAt: new Date(Date.now() - 24 * 3600000).toISOString() },
  { id: 5, type: "system",  title: "KYC Verified ✅", message: "Your identity verification is complete. Book any car in our premium fleet.", isRead: true, createdAt: new Date(Date.now() - 2 * 86400000).toISOString() },
  { id: 6, type: "support", title: "Ticket Resolved", message: "Support ticket #SUP-4812 has been resolved.", isRead: true, createdAt: new Date(Date.now() - 3 * 86400000).toISOString() },
];

type FilterType = "all" | NotifType;

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "all",     label: "All" },
  { id: "booking", label: "Bookings" },
  { id: "payment", label: "Payments" },
  { id: "offer",   label: "Offers" },
  { id: "system",  label: "System" },
  { id: "review",  label: "Reviews" },
  { id: "support", label: "Support" },
];

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (m < 1) return "Just now";
  if (m < 60) return `${m} min ago`;
  if (h < 24) return `${h} hr ago`;
  if (d === 1) return "Yesterday";
  if (d < 7) return `${d} days ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

const API_BASE = "/api";
async function apiFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (res.status === 204) return null;
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<Notif[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>("all");

  const load = async () => {
    setLoading(true);
    try {
      const data = await apiFetch("/dashboard/notifications");
      const list: Notif[] = Array.isArray(data) && data.length > 0 ? data : DEMO_NOTIFS;
      setNotifs(list);
    } catch {
      setNotifs(DEMO_NOTIFS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const unread = notifs.filter(n => !n.isRead).length;

  const markRead = async (id: number) => {
    setNotifs(p => p.map(n => n.id === id ? { ...n, isRead: true } : n));
    apiFetch(`/dashboard/notifications/${id}/read`, { method: "PATCH" }).catch(() => {});
  };

  const markAllRead = async () => {
    setNotifs(p => p.map(n => ({ ...n, isRead: true })));
    apiFetch("/dashboard/notifications/read-all", { method: "PATCH" }).catch(() => {});
  };

  const deleteNotif = (id: number) => setNotifs(p => p.filter(n => n.id !== id));
  const clearAll = () => setNotifs([]);

  const filtered = notifs.filter(n => filter === "all" || n.type === filter);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground flex items-center gap-3">
            Notifications
            {unread > 0 && (
              <span className="text-sm font-bold bg-destructive text-white px-2.5 py-1 rounded-full">{unread} new</span>
            )}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Stay updated with your bookings and offers</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {unread > 0 && (
            <Button variant="outline" onClick={markAllRead} className="rounded-xl border-border hover:border-primary text-sm h-10">
              <CheckCheck className="w-4 h-4 mr-2" /> Mark all read
            </Button>
          )}
          {notifs.length > 0 && (
            <Button variant="outline" onClick={clearAll} className="rounded-xl border-border hover:border-destructive hover:text-destructive text-sm h-10">
              <Trash2 className="w-4 h-4 mr-2" /> Clear all
            </Button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {FILTERS.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            className={`px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all border whitespace-nowrap shrink-0 ${
              filter === f.id ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-white border-border text-muted-foreground hover:border-primary"
            }`}>
            {f.label}
            {f.id === "all" && unread > 0 && (
              <span className="ml-1.5 text-[10px] bg-destructive text-white rounded-full px-1.5 py-0.5 font-bold">{unread}</span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-primary/40" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-16 text-center shadow-sm">
          <Bell className="w-14 h-14 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="font-serif text-xl font-bold text-foreground mb-2">No notifications</h3>
          <p className="text-muted-foreground text-sm">You're all caught up!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(n => {
            const cfg = TYPE_CONFIG[n.type] ?? TYPE_CONFIG.system;
            const Icon = cfg.icon;
            return (
              <div key={n.id}
                className={`group flex items-start gap-3 sm:gap-4 bg-white rounded-2xl border shadow-sm p-3.5 sm:p-4 hover:border-primary/30 transition-all cursor-pointer ${
                  !n.isRead ? "border-primary/20 bg-primary/5" : "border-border"
                }`}
                onClick={() => markRead(n.id)}>
                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${cfg.bg}`}>
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 sm:gap-3">
                    <p className={`text-sm font-semibold leading-snug ${!n.isRead ? "text-foreground" : "text-foreground/80"}`}>{n.title}</p>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] text-muted-foreground whitespace-nowrap">{timeAgo(n.createdAt)}</span>
                      {!n.isRead && <span className="w-2 h-2 bg-primary rounded-full shrink-0" />}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed line-clamp-2">{n.message}</p>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); deleteNotif(n.id); }}
                  className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all shrink-0">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
