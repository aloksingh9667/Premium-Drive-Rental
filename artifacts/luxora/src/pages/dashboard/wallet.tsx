import { useState } from "react";
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, Gift, CheckCircle2, X, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetWallet } from "@workspace/api-client-react";
import { useDashboard } from "@/context/DashboardContext";
import { useQueryClient } from "@tanstack/react-query";
import { useRazorpay } from "@/hooks/useRazorpay";
import { useAuth } from "@/context/AuthContext";

const AMOUNTS = [500, 1000, 2000, 5000];

export default function WalletPage() {
  const { loyaltyPoints } = useDashboard();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { data: walletData, isLoading, refetch } = useGetWallet();
  const { openCheckout, verifyPayment } = useRazorpay();

  const walletBalance = (walletData as any)?.balance ?? 0;
  const txns: any[] = (walletData as any)?.transactions ?? [];

  const [addAmount, setAddAmount] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [filterTag, setFilterTag] = useState<string>("all");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const totalAdded = txns.filter(t => t.type === "credit").reduce((s, t) => s + Number(t.amount), 0);
  const totalUsed  = txns.filter(t => t.type === "debit").reduce((s, t) => s + Math.abs(Number(t.amount)), 0);

  const handleAddMoney = async () => {
    const amount = Number(addAmount || selected);
    if (!amount || amount < 10) return;
    setStatus("loading");

    await openCheckout({
      amount,
      purpose: "wallet_topup",
      description: `Add ₹${amount} to Luxora Wallet`,
      prefillName: user?.name,
      prefillEmail: user?.email,
      prefillContact: user?.phone ?? undefined,
      onSuccess: async (payData) => {
        try {
          await verifyPayment({ ...payData, amount, purpose: "wallet_topup" });
          setStatusMsg(`₹${amount} added successfully!`);
          setStatus("success");
          setAddAmount("");
          setSelected(null);
          refetch();
          queryClient.invalidateQueries({ queryKey: ["user", "stats"] });
          setTimeout(() => setStatus("idle"), 3500);
        } catch (err: any) {
          setStatusMsg(err.message ?? "Verification failed");
          setStatus("error");
          setTimeout(() => setStatus("idle"), 4000);
        }
      },
      onFailure: (err) => {
        if (err?.message !== "Payment cancelled") {
          setStatusMsg(err?.message ?? "Payment failed");
          setStatus("error");
          setTimeout(() => setStatus("idle"), 4000);
        } else {
          setStatus("idle");
        }
      },
    });
  };

  const filteredTxns = filterTag === "all"
    ? txns
    : txns.filter(t => t.type === filterTag || t.description?.toLowerCase().includes(filterTag.toLowerCase()));

  const formatDate = (d: string) => {
    try { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
    catch { return d; }
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">My Wallet</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your Luxora balance and transactions</p>
      </div>

      {/* Balance + Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-1 bg-[#0f0f10] rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-8 translate-x-8 blur-2xl" />
          <Wallet className="w-8 h-8 text-primary mb-4 relative z-10" />
          <p className="text-white/60 text-xs uppercase tracking-widest mb-1 relative z-10">Available Balance</p>
          {isLoading ? (
            <div className="h-10 w-32 bg-white/10 rounded-lg animate-pulse" />
          ) : (
            <p className="font-mono text-4xl font-black text-white relative z-10">₹{walletBalance.toLocaleString()}</p>
          )}
          <p className="text-white/40 text-xs mt-2 relative z-10">Luxora Wallet</p>
        </div>
        {[
          { icon: ArrowUpRight, label: "Total Added",    val: `₹${totalAdded.toLocaleString()}`,  sub: "Lifetime credits",   color: "text-green-600", bg: "bg-green-50" },
          { icon: Gift,          label: "Loyalty Points", val: loyaltyPoints.toLocaleString(),       sub: "Redeem for discounts", color: "text-primary",  bg: "bg-primary/10" },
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
        {/* Add Money */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border shadow-sm p-6 space-y-5 h-fit">
          <div>
            <h2 className="font-serif text-xl font-bold text-foreground">Add Money</h2>
            <p className="text-muted-foreground text-xs mt-1">Secure payment via Razorpay</p>
          </div>

          {/* Status feedback */}
          {status === "success" && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> {statusMsg}
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl px-4 py-3 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" /> {statusMsg}
            </div>
          )}

          {/* Quick amounts */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Quick Add</p>
            <div className="grid grid-cols-2 gap-2">
              {AMOUNTS.map(a => (
                <button
                  key={a}
                  onClick={() => { setSelected(a); setAddAmount(String(a)); }}
                  className={`py-2.5 rounded-xl border text-sm font-bold transition-all ${selected === a ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:border-primary hover:bg-primary/5"}`}
                >
                  ₹{a.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          {/* Custom amount */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Custom Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-sm">₹</span>
              <Input
                type="number" min={10} placeholder="Enter amount"
                value={addAmount}
                onChange={e => { setAddAmount(e.target.value); setSelected(null); }}
                className="h-12 pl-7 rounded-xl text-base font-mono"
              />
            </div>
          </div>

          <Button
            onClick={handleAddMoney}
            disabled={status === "loading" || (!addAmount && !selected)}
            className="w-full h-12 bg-primary hover:bg-accent text-primary-foreground rounded-xl font-bold text-base"
          >
            {status === "loading" ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Opening Payment…</>
            ) : (
              <><Plus className="w-4 h-4 mr-2" /> Add Money via Razorpay</>
            )}
          </Button>

          {/* Security */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-xl p-3">
            <img src="https://razorpay.com/favicon.ico" alt="Razorpay" className="w-4 h-4" />
            <span>Secured by Razorpay · 100% safe & encrypted</span>
          </div>
        </div>

        {/* Transactions */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-border shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="font-serif text-xl font-bold text-foreground">Transactions</h2>
            <div className="flex gap-1.5 flex-wrap">
              {[
                { label: "All", val: "all" },
                { label: "Credits", val: "credit" },
                { label: "Debits", val: "debit" },
              ].map(f => (
                <button key={f.val} onClick={() => setFilterTag(f.val)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${filterTag === f.val ? "bg-primary text-primary-foreground" : "bg-muted/60 text-muted-foreground hover:bg-muted"}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-16 rounded-xl bg-muted/40 animate-pulse" />
              ))
            ) : filteredTxns.length === 0 ? (
              <div className="text-center py-12">
                <Wallet className="w-10 h-10 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No transactions yet</p>
                <p className="text-xs text-muted-foreground mt-1">Add money to get started</p>
              </div>
            ) : (
              filteredTxns.map((txn, i) => (
                <div key={txn.id ?? i} className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-muted/30 transition-colors border border-transparent hover:border-border">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${txn.type === "credit" ? "bg-green-100" : "bg-red-100"}`}>
                    {txn.type === "credit"
                      ? <ArrowDownLeft className="w-4 h-4 text-green-600" />
                      : <ArrowUpRight className="w-4 h-4 text-red-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{txn.description ?? (txn.type === "credit" ? "Credit" : "Debit")}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(txn.createdAt)}</p>
                  </div>
                  <p className={`font-mono font-bold text-sm shrink-0 ${txn.type === "credit" ? "text-green-600" : "text-red-500"}`}>
                    {txn.type === "credit" ? "+" : "-"}₹{Math.abs(Number(txn.amount)).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Loyalty Points Redemption */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/15 rounded-2xl flex items-center justify-center shrink-0">
              <Gift className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-foreground">Loyalty Points</h3>
              <p className="text-muted-foreground text-sm">You have <span className="font-bold text-primary">{loyaltyPoints.toLocaleString()} points</span> — redeem for wallet credits</p>
            </div>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-xl shrink-0">
            Redeem Points
          </Button>
        </div>
      </div>
    </div>
  );
}
