import { useState } from "react";
import { Tag, Copy, Check, Clock, ChevronRight, Search, Percent, Zap, Gift } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const COUPONS = [
  { code: "WEEKEND20", title: "Weekend Special", desc: "Get 20% off on all weekend bookings", discount: "20% OFF", type: "percent", validTill: "31 May 2024", minBooking: 2999, maxDiscount: 2000, category: "Weekend", applicable: "All Cars", status: "active" },
  { code: "LUXURY25", title: "Luxury Car Deal", desc: "Flat 25% off on luxury category cars", discount: "25% OFF", type: "percent", validTill: "30 Jun 2024", minBooking: 9999, maxDiscount: 5000, category: "Category", applicable: "Luxury Cars", status: "active" },
  { code: "SAVE500", title: "Flat ₹500 Off", desc: "Instant ₹500 discount on your next booking", discount: "₹500 OFF", type: "flat", validTill: "15 Jun 2024", minBooking: 2000, maxDiscount: 500, category: "General", applicable: "All Cars", status: "active" },
  { code: "NEWUSER10", title: "New User Offer", desc: "10% off on your first Luxora booking", discount: "10% OFF", type: "percent", validTill: "No expiry", minBooking: 1000, maxDiscount: 1000, category: "New User", applicable: "All Cars", status: "active" },
  { code: "REFER150", title: "Referral Bonus", desc: "Earned from referring a friend", discount: "₹150 OFF", type: "flat", validTill: "31 Dec 2024", minBooking: 1500, maxDiscount: 150, category: "Referral", applicable: "All Cars", status: "active" },
  { code: "MONSOON15", title: "Monsoon Drive", desc: "Enjoy the rains — 15% off on all drives", discount: "15% OFF", type: "percent", validTill: "Expired", minBooking: 3000, maxDiscount: 3000, category: "Seasonal", applicable: "All Cars", status: "expired" },
];

const CAT_ICONS: Record<string, typeof Tag> = {
  Weekend: Clock,
  Category: Zap,
  General: Tag,
  "New User": Gift,
  Referral: Gift,
  Seasonal: Percent,
};

const CAT_COLORS: Record<string, string> = {
  Weekend: "bg-amber-100 text-amber-700",
  Category: "bg-purple-100 text-purple-700",
  General: "bg-blue-100 text-blue-700",
  "New User": "bg-green-100 text-green-700",
  Referral: "bg-rose-100 text-rose-700",
  Seasonal: "bg-cyan-100 text-cyan-700",
};

export default function CouponsPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "expired">("active");
  const [promoInput, setPromoInput] = useState("");
  const [promoResult, setPromoResult] = useState<null | "valid" | "invalid">(null);

  const copy = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  const applyPromo = () => {
    const found = COUPONS.find(c => c.code.toLowerCase() === promoInput.trim().toLowerCase() && c.status === "active");
    setPromoResult(found ? "valid" : "invalid");
  };

  const filtered = COUPONS.filter(c => {
    if (filter !== "all" && c.status !== filter) return false;
    if (search && !c.code.toLowerCase().includes(search.toLowerCase()) && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">My Coupons</h1>
          <p className="text-muted-foreground mt-1 text-sm">{COUPONS.filter(c => c.status === "active").length} active coupons available</p>
        </div>
      </div>

      {/* Promo Code Apply */}
      <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
        <h3 className="font-serif font-bold text-base text-foreground mb-3">Have a Promo Code?</h3>
        <div className="flex gap-3">
          <Input
            value={promoInput}
            onChange={e => { setPromoInput(e.target.value.toUpperCase()); setPromoResult(null); }}
            placeholder="Enter coupon code"
            className="h-11 rounded-xl font-mono uppercase tracking-widest"
          />
          <Button onClick={applyPromo} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl h-11 px-6 font-semibold shrink-0">
            Apply
          </Button>
        </div>
        {promoResult === "valid" && (
          <p className="flex items-center gap-1.5 text-green-600 text-sm font-medium mt-2">
            <Check className="w-4 h-4" /> Coupon applied! You're saving on your next booking.
          </p>
        )}
        {promoResult === "invalid" && (
          <p className="text-destructive text-sm font-medium mt-2">Invalid or expired coupon code. Try another one.</p>
        )}
      </div>

      {/* Filter + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input className="pl-10 h-11 rounded-xl" placeholder="Search coupons..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2">
          {(["active", "all", "expired"] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize h-11 transition-all border ${filter === f ? "bg-primary text-primary-foreground border-primary" : "bg-white border-border text-muted-foreground hover:border-primary"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map(c => {
          const Icon = CAT_ICONS[c.category] || Tag;
          const expired = c.status === "expired";
          return (
            <div key={c.code} className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${expired ? "opacity-60 border-border" : "border-border hover:border-primary hover:shadow-md"}`}>
              {/* Top color stripe */}
              <div className={`h-1.5 w-full ${expired ? "bg-muted" : "bg-gradient-to-r from-primary to-accent"}`} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${expired ? "bg-muted" : "bg-primary/10"}`}>
                      <Icon className={`w-4.5 h-4.5 ${expired ? "text-muted-foreground" : "text-primary"}`} />
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${CAT_COLORS[c.category] || "bg-muted text-muted-foreground"} ${expired ? "opacity-50" : ""}`}>
                      {c.category}
                    </span>
                  </div>
                  <span className={`text-xl font-black font-mono ${expired ? "text-muted-foreground" : "text-primary"}`}>{c.discount}</span>
                </div>

                <h3 className="font-serif font-bold text-base text-foreground mb-1">{c.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{c.desc}</p>

                <div className="bg-muted/50 rounded-xl px-4 py-2.5 flex items-center justify-between mb-4 border border-dashed border-border">
                  <span className="font-mono font-bold text-sm text-foreground tracking-widest">{c.code}</span>
                  <button
                    onClick={() => copy(c.code)}
                    disabled={expired}
                    className={`flex items-center gap-1 text-xs font-bold transition-colors ${expired ? "text-muted-foreground cursor-not-allowed" : "text-primary hover:text-accent"}`}
                  >
                    {copied === c.code ? <><Check className="w-3.5 h-3.5" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-4">
                  <div className="bg-muted/30 rounded-lg p-2">
                    <p className="font-medium text-foreground text-[11px] mb-0.5">Min Booking</p>
                    <p className="font-mono font-bold">₹{c.minBooking.toLocaleString()}</p>
                  </div>
                  <div className="bg-muted/30 rounded-lg p-2">
                    <p className="font-medium text-foreground text-[11px] mb-0.5">Max Discount</p>
                    <p className="font-mono font-bold">₹{c.maxDiscount.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{expired ? "Expired" : `Valid till ${c.validTill}`}</span>
                  </div>
                  {!expired && (
                    <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent transition-colors">
                      Applicable on <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
