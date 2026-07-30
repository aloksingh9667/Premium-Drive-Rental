import { useState } from "react";
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, Gift, TrendingUp, ShieldCheck, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetWallet } from "@workspace/api-client-react";
import { useDashboard } from "@/context/DashboardContext";
import { useQueryClient } from "@tanstack/react-query";

const TAG_COLORS: Record<string, string> = {
  Referral: "bg-purple-100 text-purple-700",
  Booking:  "bg-blue-100 text-blue-700",
  Cashback: "bg-green-100 text-green-700",
  Topup:    "bg-amber-100 text-amber-700",
  Loyalty:  "bg-rose-100 text-rose-700",
  credit:   "bg-emerald-100 text-emerald-700",
  debit:    "bg-red-100 text-red-600",
};

const AMOUNTS = [500, 1000, 2000, 5000];

const PAYMENT_METHODS = [
  { id: "upi",  label: "UPI",          sub: "PhonePe · GPay · Paytm" },
  { id: "card", label: "Saved Card",   sub: "•••• 4242 (HDFC Visa)" },
  { id: "net",  label: "Net Banking",  sub: "HDFC · ICICI · SBI" },
];

export default function WalletPage() {
  const { addToWallet, loyaltyPoints } = useDashboard();
  const queryClient = useQueryClient();
  const { data: walletData, isLoading } = useGetWallet();

  const walletBalance = (walletData as any)?.balance ?? 0;
  const txns: any[] = (walletData as any)?.transactions ?? [];

  const [addAmount, setAddAmount]   = useState("");
  const [selected, setSelected]     = useState<number | null>(null);
  const [payMethod, setPayMethod]   = useState("upi");
  const [showSuccess, setShowSuccess] = useState(false);
  const [filterTag, setFilterTag]   = useState<string>("all");

  const totalAdded    = txns.filter(t => t.type === "credit").reduce((s, t) => s + Number(t.amount), 0);
  const totalUsed     = txns.filter(t => t.type === "debit").reduce((s, t) => s + Math.abs(Number(t.amount)), 0);
  const cashbackEarned = txns.filter(t => t.description?.toLowerCase().includes("cashback")).reduce((s, t) => s + Number(t.amount), 0);

  const handleAddMoney = () => {
    const amount = Number(addAmount);
    if (!amount || amount < 10) return;
    addToWallet(amount);
    setShowSuccess(true);
    setAddAmount("");
    setSelected(null);
    setTimeout(() => {
      setShowSuccess(false);
      queryClient.invalidateQueries({ queryKey: ["wallet"] });
    }, 2500);
  };

  const filteredTxns = filterTag === "all" ? txns : txns.filter(t => t.type === filterTag || t.description?.toLowerCase().includes(filterTag.toLowerCase()));

  const formatDate = (d: string) => {
    try { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
    catch { return d; }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">My Wallet</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your Luxora balance and transactions</p>
      </div>

      {/* Balance + Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Main balance */}
        <div className="sm:col-span-1 bg-[#0f0f10] rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-8 translate-x-8 blur-2xl" />
          <Wallet className="w-8 h-8 text-primary mb-4 relative z-10" />
          <p className="text-white/60 text-xs uppercase tracking-widest mb-1 relative z-10">Available Balance</p>
          {isLoading ? (
            <div className="h-10 w-32 bg-white/10 rounded-lg animate-pulse" />
          ) : (
            <p className="font-mono text-4xl font-black text-white relative z-10">
              ₹{walletBalance.toLocaleString()}
            </p>
          )}
          <p className="text-white/40 text-xs mt-2 relative z-10">Luxora Wallet</p>
        </div>

        {/* Stats */}
        {[
          { icon: ArrowUpRight,  label: "Total Added",       val: `₹${totalAdded.toLocaleString()}`,     sub: "Lifetime credits",  color: "text-green-600", bg: "bg-green-50"  },
          { icon: Gift,          label: "Loyalty Points",    val: loyaltyPoints.toLocaleString(),          sub: "Redeem for discounts", color: "text-primary",  bg: "bg-primary/10" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl border border-border p-5 shadow-sm flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center shrink-0`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="font-mono font-black text-xl text-foreground">{stat.val}</p>
                <p className="text-[11px] text-muted-foreground">{stat.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Add Money Panel */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border shadow-sm p-6 space-y-5 h-fit">
          <div>
            <h2 className="font-serif text-xl font-bold text-foreground">Add Money</h2>
            <p className="text-muted-foreground text-xs mt-0.5">Instant wallet top-up</p>
          </div>

          {/* Quick amounts */}
          <div className="grid grid-cols-4 gap-2">
            {AMOUNTS.map(a => (
              <button
                key={a}
                onClick={() => { setSelected(a); setAddAmount(String(a)); }}
                className={`py-2.5 rounded-xl text-sm font-semibold transition-all border ${selected === a ? "bg-primary text-white border-primary shadow-sm" : "border-border text-foreground hover:border-primary"}`}
              >
                ₹{a >= 1000 ? `${a / 1000}K` : a}
              </button>
            ))}
          </div>

          {/* Custom amount */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">₹</span>
            <Input
              placeholder="Custom amount"
              value={addAmount}
              onChange={e => { setAddAmount(e.target.value); setSelected(null); }}
              className="pl-8 rounded-xl h-12 text-base font-mono"
            />
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pay via</p>
            {PAYMENT_METHODS.map(m => (
              <button
                key={m.id}
                onClick={() => setPayMethod(m.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-all ${payMethod === m.id ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/50"}`}
              >
                <span className="font-medium">{m.label}</span>
                <span className="text-[11px] text-muted-foreground">{m.sub}</span>
              </button>
            ))}
          </div>

          {/* Trust badge */}
          <div className="bg-muted rounded-xl p-3 flex items-center gap-2.5 text-xs text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
            <span>256-bit encrypted &amp; RBI compliant. Money credited instantly.</span>
          </div>

          <Button
            className="w-full bg-primary hover:bg-accent text-primary-foreground rounded-xl h-12 text-base font-bold"
            onClick={handleAddMoney}
            disabled={!addAmount || Number(addAmount) < 10}
          >
            <Plus className="w-4 h-4 mr-2" /> Add ₹{Number(addAmount) >= 10 ? Number(addAmount).toLocaleString() : "—"}
          </Button>

          {/* Success */}
          {showSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2 text-sm text-green-700">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
              <span>₹{Number(addAmount || selected || 0).toLocaleString()} added to your wallet!</span>
              <button onClick={() => setShowSuccess(false)} className="ml-auto"><X className="w-3.5 h-3.5" /></button>
            </div>
          )}
        </div>

        {/* Transactions */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-border shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-bold text-foreground">Transactions</h2>
            <div className="flex gap-2">
              {["all", "credit", "debit"].map(f => (
                <button
                  key={f}
                  onClick={() => setFilterTag(f)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${filterTag === f ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="flex items-center gap-4 py-3 border-b border-border animate-pulse">
                  <div className="w-10 h-10 bg-muted rounded-xl shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-3 bg-muted rounded w-48" />
                    <div className="h-2.5 bg-muted rounded w-24" />
                  </div>
                  <div className="h-5 bg-muted rounded w-20" />
                </div>
              ))}
            </div>
          ) : filteredTxns.length === 0 ? (
            <div className="py-16 text-center">
              <TrendingUp className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">No transactions yet.</p>
            </div>
          ) : (
            <div className="space-y-0 divide-y divide-border max-h-[420px] overflow-y-auto pr-1">
              {filteredTxns.map((t, i) => {
                const isCredit = t.type === "credit";
                const tag = t.description?.includes("cashback") ? "Cashback" : t.description?.includes("top-up") ? "Topup" : t.type;
                return (
                  <div key={t.id ?? i} className="flex items-center gap-4 py-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isCredit ? "bg-green-50" : "bg-red-50"}`}>
                      {isCredit
                        ? <ArrowUpRight className="w-5 h-5 text-green-600" />
                        : <ArrowDownLeft className="w-5 h-5 text-red-500" />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{t.description ?? "Transaction"}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-[11px] text-muted-foreground">{formatDate(t.createdAt ?? t.date ?? "")}</p>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${TAG_COLORS[tag] ?? TAG_COLORS[t.type] ?? "bg-muted text-muted-foreground"}`}>
                          {tag}
                        </span>
                      </div>
                    </div>
                    <p className={`font-mono font-bold text-sm shrink-0 ${isCredit ? "text-green-600" : "text-red-500"}`}>
                      {isCredit ? "+" : "−"}₹{Math.abs(Number(t.amount)).toLocaleString()}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Loyalty Points section */}
      <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-amber-50 rounded-2xl border border-primary/20 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
              <Gift className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-foreground">Loyalty Points</h3>
              <p className="text-muted-foreground text-sm mt-0.5">Earn points on every booking, redeem as wallet balance</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-3xl font-black text-primary">{loyaltyPoints.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">= ₹{Math.floor(loyaltyPoints / 10).toLocaleString()} value</p>
            <Button variant="outline" size="sm" className="mt-2 border-primary/30 text-primary hover:bg-primary/5 rounded-xl">
              Redeem Points
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
