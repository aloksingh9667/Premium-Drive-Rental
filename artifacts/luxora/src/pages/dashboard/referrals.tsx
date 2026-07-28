import { useState } from "react";
import { Copy, Check, Gift, Users, TrendingUp, Share2, Link2, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const REFERRED = [
  { name: "Rahul Mehta", date: "28 Jul 2024", status: "signed_up", earned: 500, avatar: "RM" },
  { name: "Priya Sharma", date: "15 Jun 2024", status: "booked", earned: 500, avatar: "PS" },
  { name: "Ankit Gupta", date: "3 May 2024", status: "booked", earned: 500, avatar: "AG" },
  { name: "Sneha Rao", date: "12 Apr 2024", status: "signed_up", earned: 0, avatar: "SR" },
];

const HOW_IT_WORKS = [
  { step: "1", title: "Share your link", desc: "Copy your unique referral link and share it with friends via WhatsApp, email, or social media." },
  { step: "2", title: "They sign up", desc: "Your friend creates a Luxora account using your referral link." },
  { step: "3", title: "They book a car", desc: "When they complete their first booking (min ₹2,000), you both get rewarded." },
  { step: "4", title: "Both earn rewards", desc: "You get ₹500 wallet credit. They get ₹150 off their first booking." },
];

const REFERRAL_LINK = "https://luxora.in/ref/JOHN2024";

export default function ReferralsPage() {
  const [copied, setCopied] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [sent, setSent] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(REFERRAL_LINK).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sendInvite = () => {
    if (!emailInput.trim()) return;
    setSent(true);
    setEmailInput("");
    setTimeout(() => setSent(false), 3000);
  };

  const totalEarned = REFERRED.reduce((s, r) => s + r.earned, 0);
  const successfulReferrals = REFERRED.filter(r => r.status === "booked").length;

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">Refer & Earn</h1>
        <p className="text-muted-foreground mt-1 text-sm">Invite friends and earn ₹500 for every successful referral</p>
      </div>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-secondary text-white p-8 md:p-10">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-black/60" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full translate-x-20 -translate-y-20" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/5 rounded-full -translate-x-10 translate-y-10" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Gift className="w-5 h-5 text-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-widest">Referral Program</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">
              Earn <span className="text-primary">₹500</span><br />Per Referral
            </h2>
            <p className="text-white/60 text-sm max-w-sm leading-relaxed">
              Share your link, your friend gets ₹150 off their first drive, and you earn ₹500 wallet credit instantly.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 shrink-0">
            {[
              { label: "Total Earned", value: `₹${totalEarned.toLocaleString()}`, icon: TrendingUp },
              { label: "Successful", value: successfulReferrals, icon: Star },
              { label: "Pending", value: REFERRED.filter(r => r.status === "signed_up").length, icon: Users },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm border border-white/10">
                  <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="font-mono text-2xl font-black text-white">{s.value}</p>
                  <p className="text-white/60 text-xs mt-0.5">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Share Link */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-6 space-y-5">
          <h3 className="font-serif font-bold text-lg text-foreground">Your Referral Link</h3>

          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Link2 className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                readOnly
                value={REFERRAL_LINK}
                className="w-full pl-9 pr-4 py-3 rounded-xl border border-border text-sm font-mono bg-muted/30 text-foreground focus:outline-none"
              />
            </div>
            <Button onClick={copyLink} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-5 shrink-0">
              {copied ? <><Check className="w-4 h-4 mr-1.5" /> Copied!</> : <><Copy className="w-4 h-4 mr-1.5" /> Copy</>}
            </Button>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">Share via</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "WhatsApp", bg: "bg-green-500", emoji: "💬" },
                { label: "Email", bg: "bg-blue-500", emoji: "📧" },
                { label: "Twitter", bg: "bg-sky-500", emoji: "🐦" },
                { label: "Facebook", bg: "bg-blue-700", emoji: "📘" },
                { label: "Telegram", bg: "bg-cyan-500", emoji: "✈️" },
                { label: "Copy Link", bg: "bg-muted", emoji: "🔗" },
              ].map((s, i) => (
                <button key={i} className={`${s.bg} text-white rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity`}>
                  <span>{s.emoji}</span> {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <p className="text-sm font-semibold text-foreground mb-3">Invite by Email</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="friend@email.com"
                value={emailInput}
                onChange={e => setEmailInput(e.target.value)}
                className="flex-1 h-11 rounded-xl"
              />
              <Button onClick={sendInvite} className="bg-secondary hover:bg-secondary/80 text-white rounded-xl h-11 px-5 shrink-0">
                {sent ? <><Check className="w-4 h-4 mr-1.5" /> Sent!</> : <>Send <ArrowRight className="w-4 h-4 ml-1.5" /></>}
              </Button>
            </div>
          </div>
        </div>

        {/* Referral History */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
          <h3 className="font-serif font-bold text-lg text-foreground mb-5">Referral History</h3>
          {REFERRED.length === 0 ? (
            <div className="text-center py-10">
              <Users className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">No referrals yet. Start sharing!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {REFERRED.map((r, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-primary text-xs font-bold">{r.avatar}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${r.status === "booked" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                      {r.status === "booked" ? "Completed" : "Signed Up"}
                    </span>
                    <p className={`font-mono font-bold text-sm mt-0.5 ${r.earned > 0 ? "text-green-600" : "text-muted-foreground"}`}>
                      {r.earned > 0 ? `+₹${r.earned}` : "Pending"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* How it Works */}
      <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
        <h3 className="font-serif font-bold text-lg text-foreground mb-6">How It Works</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={i} className="relative">
              {i < HOW_IT_WORKS.length - 1 && (
                <div className="hidden lg:block absolute top-5 left-full w-full h-0.5 bg-border z-0 -translate-x-1/2" />
              )}
              <div className="relative z-10">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-black text-sm mb-4 shadow-md">
                  {step.step}
                </div>
                <h4 className="font-semibold text-sm text-foreground mb-1.5">{step.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
