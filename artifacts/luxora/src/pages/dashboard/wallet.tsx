import { useState } from "react";
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, CreditCard, Gift, TrendingUp, ChevronRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TXN = [
  { id: "T001", type: "credit", label: "Referral Bonus – Rahul M.", amount: 500, date: "28 Jul 2024", balance: 12450, tag: "Referral" },
  { id: "T002", type: "debit", label: "Booking BK-2365 Payment", amount: -2000, date: "5 Jul 2024", balance: 11950, tag: "Booking" },
  { id: "T003", type: "credit", label: "Cashback – Weekend Offer", amount: 800, date: "15 Jun 2024", balance: 13950, tag: "Cashback" },
  { id: "T004", type: "credit", label: "Added via UPI", amount: 5000, date: "1 Jun 2024", balance: 13150, tag: "Topup" },
  { id: "T005", type: "debit", label: "Booking BK-2341 Refund Used", amount: -1500, date: "20 May 2024", balance: 8150, tag: "Booking" },
  { id: "T006", type: "credit", label: "Loyalty Points Converted", amount: 1200, date: "10 May 2024", balance: 9650, tag: "Loyalty" },
  { id: "T007", type: "credit", label: "Added via Net Banking", amount: 3000, date: "2 May 2024", balance: 8450, tag: "Topup" },
];

const TAG_COLORS: Record<string, string> = {
  Referral: "bg-purple-100 text-purple-700",
  Booking: "bg-blue-100 text-blue-700",
  Cashback: "bg-green-100 text-green-700",
  Topup: "bg-amber-100 text-amber-700",
  Loyalty: "bg-rose-100 text-rose-700",
};

const AMOUNTS = [500, 1000, 2000, 5000];

export default function WalletPage() {
  const [addAmount, setAddAmount] = useState("");
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">My Wallet</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your Luxora balance and transaction history</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Balance Card */}
        <div className="lg:col-span-1 space-y-4">
          {/* Main Balance */}
          <div className="relative rounded-3xl overflow-hidden bg-secondary text-white p-6 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-black/50" />
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full -translate-y-12 translate-x-12" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <Wallet className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm text-white/70">Luxora Wallet</span>
              </div>
              <p className="text-white/60 text-sm mb-1">Available Balance</p>
              <p className="font-mono text-4xl font-black text-primary mb-1">₹12,450</p>
              <p className="text-white/50 text-xs">Last updated: Today, 9:32 AM</p>
              <div className="flex gap-3 mt-6">
                <div className="flex-1 bg-white/10 rounded-xl px-3 py-2.5 text-center">
                  <p className="text-xs text-white/60 mb-0.5">Loyalty Points</p>
                  <p className="font-mono font-bold text-primary text-base">2,340</p>
                </div>
                <div className="flex-1 bg-white/10 rounded-xl px-3 py-2.5 text-center">
                  <p className="text-xs text-white/60 mb-0.5">Cashback</p>
                  <p className="font-mono font-bold text-green-400 text-base">₹1,800</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl border border-border p-4 shadow-sm">
              <ArrowUpRight className="w-5 h-5 text-green-600 mb-2" />
              <p className="font-mono text-lg font-black text-green-600">₹10,500</p>
              <p className="text-xs text-muted-foreground">Total Added</p>
            </div>
            <div className="bg-white rounded-2xl border border-border p-4 shadow-sm">
              <ArrowDownLeft className="w-5 h-5 text-blue-600 mb-2" />
              <p className="font-mono text-lg font-black text-blue-600">₹3,500</p>
              <p className="text-xs text-muted-foreground">Total Used</p>
            </div>
            <div className="bg-white rounded-2xl border border-border p-4 shadow-sm">
              <Gift className="w-5 h-5 text-purple-600 mb-2" />
              <p className="font-mono text-lg font-black text-purple-600">₹2,300</p>
              <p className="text-xs text-muted-foreground">Rewards Earned</p>
            </div>
            <div className="bg-white rounded-2xl border border-border p-4 shadow-sm">
              <TrendingUp className="w-5 h-5 text-amber-600 mb-2" />
              <p className="font-mono text-lg font-black text-amber-600">₹800</p>
              <p className="text-xs text-muted-foreground">Cashback Earned</p>
            </div>
          </div>

          {/* Add Money */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
            <h3 className="font-serif font-bold text-base text-foreground mb-4">Add Money</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {AMOUNTS.map(a => (
                <button
                  key={a}
                  onClick={() => { setSelected(a); setAddAmount(String(a)); }}
                  className={`py-2.5 rounded-xl text-sm font-bold border transition-all ${selected === a ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary"}`}
                >
                  ₹{a.toLocaleString()}
                </button>
              ))}
            </div>
            <Input
              type="number"
              placeholder="Or enter custom amount"
              value={addAmount}
              onChange={e => { setAddAmount(e.target.value); setSelected(null); }}
              className="h-11 rounded-xl mb-3 text-sm"
            />
            <Button className="w-full bg-primary hover:bg-accent text-primary-foreground rounded-xl h-11 font-bold">
              <Plus className="w-4 h-4 mr-2" /> Add Money
            </Button>
            <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
              256-bit encrypted · UPI · Cards · Net Banking
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden h-full">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h3 className="font-serif font-bold text-lg text-foreground">Transaction History</h3>
              <button className="text-primary text-xs font-semibold hover:text-accent flex items-center gap-1">
                View All <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="divide-y divide-border">
              {TXN.map((t) => (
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
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${TAG_COLORS[t.tag] || "bg-muted text-muted-foreground"}`}>{t.tag}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-mono font-bold text-base ${t.type === "credit" ? "text-green-600" : "text-red-600"}`}>
                      {t.type === "credit" ? "+" : ""}₹{Math.abs(t.amount).toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">Bal: ₹{t.balance.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
