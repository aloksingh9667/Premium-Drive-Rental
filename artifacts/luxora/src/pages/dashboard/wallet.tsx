import { useState } from "react";
import { Link } from "wouter";
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, Gift, TrendingUp, ChevronRight, ShieldCheck, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDashboard } from "@/context/DashboardContext";

const INITIAL_TXN = [
  { id: "T001", type: "credit" as const, label: "Referral Bonus – Rahul M.", amount: 500,  date: "28 Jul 2024", balance: 12450, tag: "Referral" },
  { id: "T002", type: "debit"  as const, label: "Booking BK-2365 Payment",   amount: -2000, date: "5 Jul 2024",  balance: 11950, tag: "Booking"  },
  { id: "T003", type: "credit" as const, label: "Cashback – Weekend Offer",  amount: 800,  date: "15 Jun 2024", balance: 13950, tag: "Cashback" },
  { id: "T004", type: "credit" as const, label: "Added via UPI",             amount: 5000, date: "1 Jun 2024",  balance: 13150, tag: "Topup"    },
  { id: "T005", type: "debit"  as const, label: "Booking BK-2341 Refund",    amount: -1500, date: "20 May 2024", balance: 8150,  tag: "Booking"  },
  { id: "T006", type: "credit" as const, label: "Loyalty Points Converted",  amount: 1200, date: "10 May 2024", balance: 9650,  tag: "Loyalty"  },
  { id: "T007", type: "credit" as const, label: "Added via Net Banking",     amount: 3000, date: "2 May 2024",  balance: 8450,  tag: "Topup"    },
];

const TAG_COLORS: Record<string, string> = {
  Referral: "bg-purple-100 text-purple-700",
  Booking:  "bg-blue-100 text-blue-700",
  Cashback: "bg-green-100 text-green-700",
  Topup:    "bg-amber-100 text-amber-700",
  Loyalty:  "bg-rose-100 text-rose-700",
};

const AMOUNTS = [500, 1000, 2000, 5000];

const PAYMENT_METHODS = [
  { id: "upi",  label: "UPI",          sub: "PhonePe · GPay · Paytm" },
  { id: "card", label: "Saved Card",   sub: "•••• 4242 (HDFC Visa)" },
  { id: "net",  label: "Net Banking",  sub: "HDFC · ICICI · SBI" },
];

export default function WalletPage() {
  const { walletBalance, addToWallet, loyaltyPoints } = useDashboard();
  const [txns, setTxns] = useState(INITIAL_TXN);
  const [addAmount, setAddAmount]   = useState("");
  const [selected, setSelected]     = useState<number | null>(null);
  const [payMethod, setPayMethod]   = useState("upi");
  const [showSuccess, setShowSuccess] = useState(false);
  const [filterTag, setFilterTag]   = useState<string>("all");

  const totalAdded = txns.filter(t => t.type === "credit").reduce((s, t) => s + t.amount, 0);
  const totalUsed  = txns.filter(t => t.type === "debit").reduce((s, t) => s + Math.abs(t.amount), 0);
  const cashbackEarned = txns.filter(t => t.tag === "Cashback").reduce((s, t) => s + t.amount, 0);

  const handleAddMoney = () => {
    const amount = Number(addAmount);
    if (!amount || amount < 10) return;
    addToWallet(amount);
    const newTxn = {
      id: `T${Date.now()}`,
      type: "credit" as const,
      label: `Added via ${PAYMENT_METHODS.find(p => p.id === payMethod)?.label ?? "UPI"}`,
      amount,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      balance: walletBalance + amount,
      tag: "Topup",
    };
    setTxns(p => [newTxn, ...p]);
    setAddAmount("");
    setSelected(null);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const filteredTxns = filterTag === "all" ? txns : txns.filter(t => t.tag === filterTag);
  const tags = ["all", ...Array.from(new Set(txns.map(t => t.tag)))];

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">My Wallet</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your Luxora balance and transaction history</p>
      </div>

      {/* Success toast */}
      {showSuccess && (
        <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-2xl px-5 py-3 text-green-700 font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          Money added successfully! Your wallet balance has been updated.
          <button onClick={() => setShowSuccess(false)} className="ml-auto text-green-500 hover:text-green-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT — Balance card + Add money */}
        <div className="lg:col-span-1 space-y-4">
          {/* Balance Card */}
          <div className="relative rounded-3xl overflow-hidden bg-secondary text-white p-6 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-black/50" />
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full -translate-y-12 translate-x-12" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <Wallet className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm text-white/70">Luxora Wallet</span>
              </div>
              <p className="text-white/60 text-sm mb-1">Available Balance</p>
              <p className="font-mono text-4xl font-black text-primary mb-1">₹{walletBalance.toLocaleString()}</p>
              <p className="text-white/50 text-xs">Last updated: Just now</p>
              <div className="flex gap-3 mt-6">
                <div className="flex-1 bg-white/10 rounded-xl px-3 py-2.5 text-center">
                  <p className="text-xs text-white/60 mb-0.5">Loyalty Points</p>
                  <p className="font-mono font-bold text-primary text-base">{loyaltyPoints.toLocaleString()}</p>
                </div>
                <div className="flex-1 bg-white/10 rounded-xl px-3 py-2.5 text-center">
                  <p className="text-xs text-white/60 mb-0.5">Cashback</p>
                  <p className="font-mono font-bold text-green-400 text-base">₹{cashbackEarned.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: ArrowUpRight, value: `₹${totalAdded.toLocaleString()}`, label: "Total Added",    color: "text-green-600",  bg: "bg-green-100" },
              { icon: ArrowDownLeft, value: `₹${totalUsed.toLocaleString()}`, label: "Total Used",     color: "text-blue-600",   bg: "bg-blue-100" },
              { icon: Gift,          value: `₹${(totalAdded - totalUsed - walletBalance + 12450).toLocaleString()}`, label: "Rewards",  color: "text-purple-600", bg: "bg-purple-100" },
              { icon: TrendingUp,    value: `₹${cashbackEarned.toLocaleString()}`, label: "Cashback",  color: "text-amber-600",  bg: "bg-amber-100" },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="bg-white rounded-2xl border border-border p-4 shadow-sm">
                  <Icon className={`w-5 h-5 ${s.color} mb-2`} />
                  <p className={`font-mono text-lg font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              );
            })}
          </div>

          {/* Add Money */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
            <h3 className="font-serif font-bold text-base mb-4">Add Money</h3>

            {/* Quick amounts */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {AMOUNTS.map(a => (
                <button key={a} onClick={() => { setSelected(a); setAddAmount(String(a)); }}
                  className={`py-2.5 rounded-xl text-sm font-bold border transition-all ${selected === a ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary"}`}>
                  ₹{a.toLocaleString()}
                </button>
              ))}
            </div>
            <Input type="number" placeholder="Or enter custom amount" value={addAmount}
              onChange={e => { setAddAmount(e.target.value); setSelected(null); }}
              className="h-11 rounded-xl mb-4 text-sm" />

            {/* Payment method */}
            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Pay via</p>
            <div className="space-y-2 mb-4">
              {PAYMENT_METHODS.map(m => (
                <label key={m.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${payMethod === m.id ? "border-primary bg-primary/5" : "border-border hover:border-primary"}`}>
                  <input type="radio" name="payMethod" value={m.id} checked={payMethod === m.id} onChange={() => setPayMethod(m.id)} className="accent-primary" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{m.label}</p>
                    <p className="text-xs text-muted-foreground">{m.sub}</p>
                  </div>
                </label>
              ))}
            </div>

            <Button onClick={handleAddMoney} disabled={!addAmount || Number(addAmount) < 10}
              className="w-full bg-primary hover:bg-accent text-primary-foreground rounded-xl h-11 font-bold">
              <Plus className="w-4 h-4 mr-2" /> Add ₹{Number(addAmount) > 0 ? Number(addAmount).toLocaleString() : "–"}
            </Button>
            <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
              256-bit encrypted · Instant credit
            </div>
          </div>

          {/* Quick links */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-4">
            <h3 className="font-serif font-bold text-sm text-foreground mb-3">Quick Links</h3>
            <div className="space-y-1">
              {[
                { label: "View Coupons", href: "/coupons" },
                { label: "Refer & Earn ₹500", href: "/referrals" },
                { label: "Book a Car", href: "/cars" },
              ].map((l, i) => (
                <Link key={i} href={l.href}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-muted transition-colors text-sm text-foreground">
                  {l.label}
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Transaction History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
              <h3 className="font-serif font-bold text-lg text-foreground mb-3">Transaction History</h3>
              {/* Filter tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                  <button key={tag} onClick={() => setFilterTag(tag)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all border ${filterTag === tag ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary"}`}>
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div className="divide-y divide-border">
              {filteredTxns.length === 0 ? (
                <div className="p-16 text-center text-muted-foreground text-sm">No transactions found.</div>
              ) : (
                filteredTxns.map((t) => (
                  <div key={t.id} className="flex items-center justify-between px-6 py-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${t.type === "credit" ? "bg-green-100" : "bg-red-100"}`}>
                        {t.type === "credit"
                          ? <ArrowDownLeft className="w-5 h-5 text-green-600" />
                          : <ArrowUpRight className="w-5 h-5 text-red-600" />
                        }
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{t.label}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-xs text-muted-foreground">{t.date}</p>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${TAG_COLORS[t.tag] || "bg-muted text-muted-foreground"}`}>
                            {t.tag}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={`font-mono font-bold text-base ${t.type === "credit" ? "text-green-600" : "text-red-600"}`}>
                        {t.type === "credit" ? "+" : ""}₹{Math.abs(t.amount).toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">Bal: ₹{t.balance.toLocaleString()}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
