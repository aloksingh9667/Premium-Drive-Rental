import { useState } from "react";
import { Bell, Check, Calendar, Car, Wallet, Tag, Shield, Star, MessageSquare, Gift, Trash2, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

type NotifType = "booking" | "payment" | "offer" | "system" | "review" | "support";

interface Notif {
  id: number;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFS: Notif[] = [
  { id: 1, type: "booking", title: "Booking Confirmed!", body: "Your booking BK-2387 for BMW X5 on 28 Aug has been confirmed. Pickup at Delhi – Connaught Place.", time: "2 mins ago", read: false },
  { id: 2, type: "offer", title: "Weekend Special is Live 🎉", body: "Get 20% off on all bookings this weekend. Use code WEEKEND20. Valid till 31 May.", time: "1 hr ago", read: false },
  { id: 3, type: "payment", title: "Payment Successful", body: "₹28,996 paid for booking BK-2387 via Razorpay. Wallet balance: ₹12,450.", time: "2 hrs ago", read: false },
  { id: 4, type: "review", title: "Rate your recent drive", body: "You returned the Tesla Model 3 on 7 Jul. How was your experience? Leave a review!", time: "Yesterday", read: true },
  { id: 5, type: "system", title: "KYC Verified ✅", body: "Your identity verification is complete. You can now book any car in our premium fleet.", time: "2 days ago", read: true },
  { id: 6, type: "support", title: "Ticket Resolved", body: "Your support ticket #SUP-4812 has been resolved. We hope your issue is fixed!", time: "3 days ago", read: true },
  { id: 7, type: "offer", title: "Loyalty Points Updated", body: "You earned 340 loyalty points from your last booking. Total: 2,340 pts. Redeem in Wallet.", time: "5 days ago", read: true },
  { id: 8, type: "booking", title: "Return Reminder ⏰", body: "Your BMW X5 rental ends tomorrow at 6:00 PM. Need more time? Extend from My Bookings.", time: "1 week ago", read: true },
  { id: 9, type: "payment", title: "Cashback Credited", body: "₹800 cashback from Weekend Offer has been added to your Luxora Wallet.", time: "1 week ago", read: true },
  { id: 10, type: "offer", title: "Flash Deal Alert ⚡", body: "Porsche 911 available at 30% off for the next 48 hours only! Book before it's gone.", time: "2 weeks ago", read: true },
];

const TYPE_CONFIG: Record<NotifType, { icon: typeof Bell; color: string; bg: string }> = {
  booking: { icon: Calendar, color: "text-blue-600", bg: "bg-blue-100" },
  payment: { icon: Wallet, color: "text-green-600", bg: "bg-green-100" },
  offer: { icon: Tag, color: "text-amber-600", bg: "bg-amber-100" },
  system: { icon: Shield, color: "text-purple-600", bg: "bg-purple-100" },
  review: { icon: Star, color: "text-rose-600", bg: "bg-rose-100" },
  support: { icon: MessageSquare, color: "text-cyan-600", bg: "bg-cyan-100" },
};

type FilterType = "all" | NotifType;

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<Notif[]>(INITIAL_NOTIFS);
  const [filter, setFilter] = useState<FilterType>("all");

  const unread = notifs.filter(n => !n.read).length;
  const markAllRead = () => setNotifs(p => p.map(n => ({ ...n, read: true })));
  const markRead = (id: number) => setNotifs(p => p.map(n => n.id === id ? { ...n, read: true } : n));
  const deleteNotif = (id: number) => setNotifs(p => p.filter(n => n.id !== id));
  const clearAll = () => setNotifs([]);

  const filtered = notifs.filter(n => filter === "all" || n.type === filter);

  const FILTERS: { id: FilterType; label: string }[] = [
    { id: "all", label: "All" },
    { id: "booking", label: "Bookings" },
    { id: "payment", label: "Payments" },
    { id: "offer", label: "Offers" },
    { id: "system", label: "System" },
    { id: "review", label: "Reviews" },
    { id: "support", label: "Support" },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground flex items-center gap-3">
            Notifications
            {unread > 0 && (
              <span className="text-sm font-bold bg-destructive text-white px-2.5 py-1 rounded-full">{unread} new</span>
            )}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Stay updated with your bookings and offers</p>
        </div>
        <div className="flex gap-2">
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
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${filter === f.id ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-white border-border text-muted-foreground hover:border-primary"}`}
          >
            {f.label}
            {f.id === "all" && unread > 0 && <span className="ml-1.5 text-[10px] bg-destructive text-white rounded-full px-1.5 py-0.5 font-bold">{unread}</span>}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-20 text-center shadow-sm">
          <Bell className="w-14 h-14 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="font-serif text-xl font-bold text-foreground mb-2">No notifications</h3>
          <p className="text-muted-foreground text-sm">You're all caught up!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(n => {
            const cfg = TYPE_CONFIG[n.type];
            const Icon = cfg.icon;
            return (
              <div
                key={n.id}
                className={`group flex items-start gap-4 bg-white rounded-2xl border shadow-sm p-4 hover:border-primary/30 transition-all cursor-pointer ${!n.read ? "border-primary/20 bg-primary/5" : "border-border"}`}
                onClick={() => markRead(n.id)}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${cfg.bg}`}>
                  <Icon className={`w-5 h-5 ${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <p className={`text-sm font-semibold leading-snug ${!n.read ? "text-foreground" : "text-foreground/80"}`}>{n.title}</p>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-muted-foreground whitespace-nowrap">{n.time}</span>
                      {!n.read && <span className="w-2 h-2 bg-primary rounded-full shrink-0" />}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed line-clamp-2">{n.body}</p>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); deleteNotif(n.id); }}
                  className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all shrink-0"
                >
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
