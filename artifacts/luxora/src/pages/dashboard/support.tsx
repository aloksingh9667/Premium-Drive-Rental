import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, MessageSquare, Phone, ChevronRight, Clock, CheckCircle2, AlertCircle, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Msg = { from: "user" | "ai"; text: string; time: string };

const QUICK_REPLIES = [
  "How do I cancel a booking?",
  "What documents do I need?",
  "How does wallet work?",
  "Track my active booking",
  "Extend my rental period",
  "Report a car issue",
];

const AI_RESPONSES: Record<string, string> = {
  cancel: "To cancel a booking, go to **My Bookings**, select the booking you want to cancel, and click **Cancel Booking**. Cancellations made 24+ hours before pickup receive a full refund. Within 24 hours, you get 50% back. Cancelled amount is returned to your wallet within 3–5 business days.",
  document: "You'll need:\n• Valid Driving License (1+ year old)\n• Government ID (Aadhaar / Passport)\n• Selfie for KYC verification\n• A credit/debit card for the security deposit\n\nAll documents can be uploaded in your profile under the **Documents** section.",
  wallet: "Your Luxora Wallet stores credits you can use for bookings. You can add money via UPI, cards, or net banking. We also credit:\n• Referral bonuses\n• Cashback from offers\n• Loyalty point conversions\n\nWallet balance never expires!",
  track: "To track your active booking:\n1. Go to **My Bookings**\n2. Click on the booking with **Active** status\n3. You'll see the live driver location and ETA\n\nYou can also call our 24/7 helpline: **1800-123-4567**",
  extend: "To extend your rental:\n1. Go to **My Bookings** → Active booking\n2. Click **Extend Rental**\n3. Select new return date and time\n4. Pay the difference amount\n\nExtensions must be requested at least 2 hours before your current end time.",
  issue: "Sorry to hear about the issue! Please:\n1. Park the car safely\n2. Call our **24/7 roadside helpline: 1800-123-4567**\n3. Or use the **Raise Ticket** button below\n\nFor emergencies, always call first. We'll reach you within 30 minutes.",
  default: "Hi! I'm **Luxe**, your Luxora AI assistant. I'm here to help with bookings, documents, wallet, and more. What can I help you with today?\n\nYou can also create a support ticket for complex issues and our team will get back to you within 2 hours.",
};

function getAIResponse(input: string): string {
  const l = input.toLowerCase();
  if (l.includes("cancel")) return AI_RESPONSES.cancel;
  if (l.includes("document") || l.includes("id") || l.includes("license") || l.includes("kyc")) return AI_RESPONSES.document;
  if (l.includes("wallet") || l.includes("money") || l.includes("balance")) return AI_RESPONSES.wallet;
  if (l.includes("track") || l.includes("active") || l.includes("location")) return AI_RESPONSES.track;
  if (l.includes("extend") || l.includes("longer") || l.includes("more day")) return AI_RESPONSES.extend;
  if (l.includes("issue") || l.includes("problem") || l.includes("broken") || l.includes("report")) return AI_RESPONSES.issue;
  return AI_RESPONSES.default;
}

const TICKETS = [
  { id: "#SUP-4812", subject: "Request to extend booking BK-2365", status: "resolved", date: "8 Jul 2024", priority: "normal" },
  { id: "#SUP-4756", subject: "Refund not received for cancelled booking", status: "in-progress", date: "22 Jun 2024", priority: "high" },
  { id: "#SUP-4690", subject: "GPS device not working properly", status: "resolved", date: "5 Jun 2024", priority: "normal" },
];

const STATUS_STYLE: Record<string, string> = {
  resolved: "bg-green-100 text-green-700",
  "in-progress": "bg-blue-100 text-blue-700",
  open: "bg-amber-100 text-amber-700",
};

function formatText(text: string) {
  return text.split("\n").map((line, i) => {
    const bold = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    return <p key={i} className="mb-1 last:mb-0" dangerouslySetInnerHTML={{ __html: bold }} />;
  });
}

export default function SupportPage() {
  const [tab, setTab] = useState<"ai" | "tickets" | "new">("ai");
  const [messages, setMessages] = useState<Msg[]>([
    { from: "ai", text: AI_RESPONSES.default, time: "Now" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages(p => [...p, { from: "user", text: msg, time: now }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages(p => [...p, { from: "ai", text: getAIResponse(msg), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
      setLoading(false);
    }, 1200);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">Support Center</h1>
          <p className="text-muted-foreground mt-1 text-sm">Get instant help from our AI or create a support ticket</p>
        </div>
        <div className="flex items-center gap-2">
          <a href="tel:18001234567" className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:border-primary transition-colors bg-white">
            <Phone className="w-4 h-4 text-primary" /> Call 1800-123-4567
          </a>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex gap-2">
        {[
          { id: "ai", label: "AI Assistant", icon: Sparkles },
          { id: "tickets", label: "My Tickets", icon: MessageSquare },
          { id: "new", label: "New Ticket", icon: Plus },
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as "ai" | "tickets" | "new")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${tab === t.id ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-white border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* AI Chat */}
      {tab === "ai" && (
        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col" style={{ height: "62vh" }}>
          {/* Chat Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-gradient-to-r from-secondary to-secondary/90">
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-secondary" />
            </div>
            <div>
              <p className="font-bold text-white text-sm">Luxe AI Assistant</p>
              <p className="text-white/60 text-xs flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" /> Online · Replies instantly</p>
            </div>
            <div className="ml-auto flex items-center gap-1 bg-primary/20 px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3 text-primary" />
              <span className="text-primary text-[10px] font-bold">AI Powered</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.from === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${m.from === "ai" ? "bg-primary/10" : "bg-secondary"}`}>
                  {m.from === "ai" ? <Bot className="w-4 h-4 text-primary" /> : <User className="w-4 h-4 text-white" />}
                </div>
                <div className={`max-w-[75%] ${m.from === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${m.from === "ai" ? "bg-muted/60 text-foreground rounded-tl-sm" : "bg-secondary text-white rounded-tr-sm"}`}>
                    {m.from === "ai" ? formatText(m.text) : m.text}
                  </div>
                  <span className="text-[10px] text-muted-foreground px-1">{m.time}</span>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-muted/60 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                  {[0, 1, 2].map(d => (
                    <span key={d} className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-5 py-2 flex gap-2 overflow-x-auto border-t border-border">
            {QUICK_REPLIES.map((q, i) => (
              <button
                key={i}
                onClick={() => sendMessage(q)}
                className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors bg-white whitespace-nowrap"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border flex gap-3">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask anything about your booking, car, or account..."
              className="flex-1 h-11 rounded-xl"
            />
            <Button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="bg-primary hover:bg-accent text-primary-foreground rounded-xl h-11 w-11 p-0 shrink-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Tickets List */}
      {tab === "tickets" && (
        <div className="space-y-4">
          {TICKETS.map(t => (
            <div key={t.id} className="bg-white rounded-2xl border border-border shadow-sm p-5 hover:border-primary/30 transition-all flex items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${t.status === "resolved" ? "bg-green-100" : "bg-blue-100"}`}>
                  {t.status === "resolved" ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <Clock className="w-5 h-5 text-blue-600" />}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-muted-foreground">{t.id}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLE[t.status]}`}>{t.status}</span>
                    {t.priority === "high" && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-600 flex items-center gap-0.5"><AlertCircle className="w-3 h-3" /> High</span>}
                  </div>
                  <p className="font-medium text-sm text-foreground">{t.subject}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{t.date}</p>
                </div>
              </div>
              <button className="text-primary hover:text-accent transition-colors shrink-0">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          ))}
          {TICKETS.length === 0 && (
            <div className="bg-white rounded-2xl border border-border p-16 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="font-semibold text-foreground mb-2">No tickets yet</p>
              <p className="text-sm text-muted-foreground">Raise a ticket and our team will respond within 2 hours.</p>
            </div>
          )}
        </div>
      )}

      {/* New Ticket */}
      {tab === "new" && (
        <div className="bg-white rounded-2xl border border-border shadow-sm p-6 max-w-2xl">
          <h3 className="font-serif text-xl font-bold text-foreground mb-1">Raise a Support Ticket</h3>
          <p className="text-muted-foreground text-sm mb-6">Our support team responds within 2 hours (Mon–Sat, 9am–9pm)</p>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground mb-1.5 block">Category</label>
                <select className="w-full border border-border rounded-xl p-3 text-sm focus:border-primary outline-none bg-white">
                  <option>Booking Issue</option>
                  <option>Payment / Refund</option>
                  <option>Vehicle Issue</option>
                  <option>Account / KYC</option>
                  <option>Wallet</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-1.5 block">Priority</label>
                <select className="w-full border border-border rounded-xl p-3 text-sm focus:border-primary outline-none bg-white">
                  <option>Normal</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">Booking ID (optional)</label>
              <Input placeholder="e.g. BK-2365" className="h-11 rounded-xl" />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">Subject</label>
              <Input placeholder="Brief summary of your issue" className="h-11 rounded-xl" />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">Description</label>
              <Textarea placeholder="Describe your issue in detail..." className="min-h-[130px] rounded-xl resize-none" />
            </div>
            <Button className="bg-primary hover:bg-accent text-primary-foreground rounded-xl h-12 px-8 font-bold">
              Submit Ticket
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
