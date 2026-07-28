import { Link, useParams } from "wouter";
import { ArrowLeft, Calendar, MapPin, Car, Shield, Star, Download, Phone, MessageSquare, Copy, Check, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const BOOKING = {
  id: "BK-2401",
  car: "Porsche 911 Carrera S",
  brand: "Porsche",
  img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=900&h=500&fit=crop&q=80",
  status: "completed",
  from: "12 Aug 2024, 10:00 AM",
  to: "15 Aug 2024, 10:00 AM",
  days: 3,
  pickup: "Mumbai – Bandra, Maharashtra 400050",
  drop: "Mumbai – Bandra, Maharashtra 400050",
  driver: "Self Drive",
  extras: ["Full Coverage Insurance", "GPS Navigator", "24/7 Concierge"],
  breakdown: [
    { label: "Porsche 911 × 3 days", amount: 59997 },
    { label: "Full Coverage Insurance × 3", amount: 2397 },
    { label: "GPS Navigator × 3", amount: 897 },
    { label: "24/7 Concierge × 3", amount: 1047 },
    { label: "Security Deposit (refunded)", amount: 0 },
  ],
  total: 64338,
  paid: "Razorpay – HDFC Visa ••••4242",
  paidOn: "11 Aug 2024, 11:42 AM",
  txnId: "RZP_202408111142_BK2401",
};

const TIMELINE = [
  { label: "Booking Confirmed", time: "11 Aug, 11:42 AM", done: true },
  { label: "Car Assigned & Verified", time: "12 Aug, 8:00 AM", done: true },
  { label: "Car Delivered", time: "12 Aug, 10:05 AM", done: true },
  { label: "Rental Active", time: "12 Aug, 10:05 AM", done: true },
  { label: "Car Returned", time: "15 Aug, 9:50 AM", done: true },
  { label: "Security Deposit Refunded", time: "17 Aug, 3:00 PM", done: true },
];

export default function BookingDetailPage() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(BOOKING.txnId).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-10 max-w-5xl">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/bookings" className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-serif text-2xl font-bold text-foreground">Booking {BOOKING.id}</h1>
            <span className="text-[11px] font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-full uppercase">Completed</span>
          </div>
          <p className="text-muted-foreground text-sm mt-0.5">Paid on {BOOKING.paidOn}</p>
        </div>
        <Button variant="outline" className="rounded-xl border-border h-10 text-sm">
          <Download className="w-4 h-4 mr-2" /> Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          {/* Car Card */}
          <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="h-56 overflow-hidden">
              <img src={BOOKING.img} alt={BOOKING.car} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="p-5">
              <p className="text-xs text-primary font-bold uppercase tracking-wider mb-0.5">{BOOKING.brand}</p>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-3">{BOOKING.car}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Pickup</p>
                    <p className="text-muted-foreground text-xs">{BOOKING.from}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Return</p>
                    <p className="text-muted-foreground text-xs">{BOOKING.to}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Duration</p>
                    <p className="text-muted-foreground text-xs">{BOOKING.days} days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
            <h3 className="font-serif font-bold text-base text-foreground mb-4">Pickup & Drop Location</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-0.5">Pickup Location</p>
                  <p className="font-medium text-sm text-foreground">{BOOKING.pickup}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-0.5">Drop Location</p>
                  <p className="font-medium text-sm text-foreground">{BOOKING.drop}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Extras */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
            <h3 className="font-serif font-bold text-base text-foreground mb-4">Add-ons & Extras</h3>
            <div className="flex flex-wrap gap-2">
              {BOOKING.extras.map((e, i) => (
                <span key={i} className="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-semibold border border-primary/20">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {e}
                </span>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
            <h3 className="font-serif font-bold text-base text-foreground mb-5">Booking Timeline</h3>
            <div className="space-y-0">
              {TIMELINE.map((t, i) => (
                <div key={i} className="flex gap-4 relative">
                  {i < TIMELINE.length - 1 && (
                    <div className="absolute left-[15px] top-7 bottom-0 w-0.5 bg-green-200" />
                  )}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${t.done ? "bg-green-100" : "bg-muted"}`}>
                    {t.done
                      ? <CheckCircle2 className="w-4 h-4 text-green-600" />
                      : <AlertCircle className="w-4 h-4 text-muted-foreground" />
                    }
                  </div>
                  <div className={`pb-5 ${i === TIMELINE.length - 1 ? "pb-0" : ""}`}>
                    <p className={`font-semibold text-sm ${t.done ? "text-foreground" : "text-muted-foreground"}`}>{t.label}</p>
                    <p className="text-xs text-muted-foreground">{t.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-5">
          {/* Price Breakdown */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
            <h3 className="font-serif font-bold text-base text-foreground mb-4">Price Breakdown</h3>
            <div className="space-y-2.5">
              {BOOKING.breakdown.filter(b => b.amount > 0).map((b, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{b.label}</span>
                  <span className="font-medium text-foreground">₹{b.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t border-border pt-2.5 flex justify-between font-bold">
                <span className="text-foreground">Total Paid</span>
                <span className="font-mono text-primary text-lg">₹{BOOKING.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
            <h3 className="font-serif font-bold text-base text-foreground mb-4">Payment Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Paid via</span>
                <span className="font-medium text-foreground text-right">{BOOKING.paid}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Paid on</span>
                <span className="font-medium text-foreground">{BOOKING.paidOn}</span>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Transaction ID</p>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-foreground truncate">{BOOKING.txnId}</span>
                  <button onClick={copy} className="text-primary hover:text-accent transition-colors shrink-0">
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5 space-y-3">
            <h3 className="font-serif font-bold text-base text-foreground mb-2">Actions</h3>
            <Button asChild className="w-full bg-primary hover:bg-accent text-primary-foreground rounded-xl h-11 font-semibold">
              <Link href="/cars/1"><Car className="w-4 h-4 mr-2" /> Book Again</Link>
            </Button>
            <Button variant="outline" className="w-full rounded-xl h-11 border-border hover:border-primary text-sm">
              <Star className="w-4 h-4 mr-2" /> Write a Review
            </Button>
            <Button variant="outline" className="w-full rounded-xl h-11 border-border hover:border-primary text-sm">
              <Shield className="w-4 h-4 mr-2" /> View Insurance
            </Button>
          </div>

          {/* Help */}
          <div className="bg-secondary rounded-2xl p-5 text-white">
            <h3 className="font-semibold text-sm mb-3">Need Help?</h3>
            <div className="space-y-2">
              <a href="tel:18001234567" className="flex items-center gap-2 py-2.5 px-3 bg-white/10 rounded-xl text-sm hover:bg-white/20 transition-colors">
                <Phone className="w-4 h-4 text-primary" /> Call Support
              </a>
              <Link href="/support" className="flex items-center gap-2 py-2.5 px-3 bg-white/10 rounded-xl text-sm hover:bg-white/20 transition-colors">
                <MessageSquare className="w-4 h-4 text-primary" /> Chat with AI
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
