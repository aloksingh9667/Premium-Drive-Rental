import { useState } from "react";
import { Link } from "wouter";
import { Car, MapPin, Clock, Fuel, Gauge, Navigation, Phone, AlertTriangle, CheckCircle2, ArrowRight, Calendar, Star, RotateCcw, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const ACTIVE_DRIVE = {
  id: "BK-2387",
  car: "BMW X5",
  brand: "BMW",
  img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=800&h=500&fit=crop&q=90",
  pickupDate: "28 Aug 2024",
  returnDate: "2 Sep 2024",
  daysLeft: 4,
  pickupLocation: "Connaught Place, Delhi",
  returnLocation: "Connaught Place, Delhi",
  fuelLevel: 78,
  odometer: "1,240 km",
  distanceCovered: "340 km",
  totalAmount: 28996,
  status: "active",
  licensePlate: "DL 01 CA 2387",
  insuranceValid: true,
  features: ["GPS Navigation", "360° Camera", "Sunroof", "Heated Seats"],
};

const PAST_DRIVES = [
  { id: "BK-2365", car: "Tesla Model 3", date: "7 Jul – 10 Jul 2024", days: 3, amount: 17997, rating: 4, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=300&h=200&fit=crop&q=80" },
  { id: "BK-2341", car: "Porsche 911 Carrera S", date: "12 Jun – 14 Jun 2024", days: 2, amount: 39998, rating: 5, img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=300&h=200&fit=crop&q=80" },
  { id: "BK-2299", car: "Mercedes C-Class", date: "13 May – 15 May 2024", days: 2, amount: 6998, rating: 5, img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=300&h=200&fit=crop&q=80" },
];

const DRIVE_STATS = [
  { label: "Total Drives", value: "18", icon: Car, color: "bg-primary/10 text-primary" },
  { label: "KM Covered", value: "4,820", icon: Gauge, color: "bg-blue-100 text-blue-600" },
  { label: "Total Spent", value: "₹1.2L", icon: Zap, color: "bg-purple-100 text-purple-600" },
  { label: "Avg Rating", value: "4.8★", icon: Star, color: "bg-amber-100 text-amber-600" },
];

function FuelBar({ level }: { level: number }) {
  const color = level > 50 ? "bg-green-500" : level > 25 ? "bg-amber-500" : "bg-red-500";
  return (
    <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
      <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${level}%` }} />
    </div>
  );
}

export default function MyDrivePage() {
  const [tab, setTab] = useState<"active" | "history">("active");
  const [showExtend, setShowExtend] = useState(false);
  const [extendDays, setExtendDays] = useState(1);

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">My Drive</h1>
          <p className="text-muted-foreground mt-1 text-sm">Track your active rental and view drive history</p>
        </div>
        <Button asChild className="bg-primary hover:bg-accent text-primary-foreground rounded-xl">
          <Link href="/cars"><Car className="w-4 h-4 mr-2" /> Book Another Car</Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {DRIVE_STATS.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-white rounded-2xl border border-border shadow-sm p-5 flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium">{s.label}</p>
                <p className="font-mono text-2xl font-black text-foreground mt-0.5">{s.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {[
          { id: "active", label: "Active Drive" },
          { id: "history", label: "Drive History" },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id as any)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${tab === t.id ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-white border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
            {t.label}
            {t.id === "active" && (
              <span className="ml-2 w-2 h-2 bg-green-400 rounded-full inline-block animate-pulse" />
            )}
          </button>
        ))}
      </div>

      {tab === "active" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Car Card */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img src={ACTIVE_DRIVE.img} alt={ACTIVE_DRIVE.car}
                  className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-green-500 text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> Active
                  </span>
                  <span className="bg-black/50 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                    {ACTIVE_DRIVE.licensePlate}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <p className="text-white/70 text-xs">{ACTIVE_DRIVE.brand}</p>
                  <p className="text-white font-serif font-bold text-2xl">{ACTIVE_DRIVE.car}</p>
                </div>
                <div className="absolute bottom-4 right-4">
                  <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 text-center">
                    <p className="text-white/70 text-[10px]">Days Left</p>
                    <p className="text-white font-mono font-black text-2xl">{ACTIVE_DRIVE.daysLeft}</p>
                  </div>
                </div>
              </div>

              <div className="p-5">
                {/* Trip Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div className="flex items-start gap-3 p-3 bg-muted/40 rounded-xl">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider">Pickup</p>
                      <p className="text-sm font-semibold text-foreground mt-0.5">{ACTIVE_DRIVE.pickupLocation}</p>
                      <p className="text-xs text-muted-foreground">{ACTIVE_DRIVE.pickupDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-muted/40 rounded-xl">
                    <Navigation className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider">Return</p>
                      <p className="text-sm font-semibold text-foreground mt-0.5">{ACTIVE_DRIVE.returnLocation}</p>
                      <p className="text-xs text-muted-foreground">{ACTIVE_DRIVE.returnDate}</p>
                    </div>
                  </div>
                </div>

                {/* Car Stats */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-muted/40 rounded-xl p-3 text-center">
                    <Gauge className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="font-mono font-bold text-sm text-foreground">{ACTIVE_DRIVE.distanceCovered}</p>
                    <p className="text-[10px] text-muted-foreground">Distance</p>
                  </div>
                  <div className="bg-muted/40 rounded-xl p-3 text-center">
                    <Calendar className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="font-mono font-bold text-sm text-foreground">{ACTIVE_DRIVE.daysLeft}d left</p>
                    <p className="text-[10px] text-muted-foreground">Duration</p>
                  </div>
                  <div className="bg-muted/40 rounded-xl p-3 text-center">
                    <Shield className="w-4 h-4 text-green-500 mx-auto mb-1" />
                    <p className="font-mono font-bold text-sm text-green-600">Valid</p>
                    <p className="text-[10px] text-muted-foreground">Insurance</p>
                  </div>
                </div>

                {/* Fuel */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <Fuel className="w-4 h-4 text-muted-foreground" /> Fuel Level
                    </div>
                    <span className={`font-mono font-bold text-sm ${ACTIVE_DRIVE.fuelLevel > 50 ? "text-green-600" : "text-amber-600"}`}>
                      {ACTIVE_DRIVE.fuelLevel}%
                    </span>
                  </div>
                  <FuelBar level={ACTIVE_DRIVE.fuelLevel} />
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {ACTIVE_DRIVE.features.map(f => (
                    <span key={f} className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">{f}</span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  <button
                    onClick={() => setShowExtend(true)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-accent transition-colors">
                    <Clock className="w-4 h-4" /> Extend Rental
                  </button>
                  <Link href={`/bookings/${ACTIVE_DRIVE.id}`}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors">
                    <ArrowRight className="w-4 h-4" /> View Details
                  </Link>
                  <a href="tel:18001234567"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors">
                    <Phone className="w-4 h-4" /> Roadside Help
                  </a>
                  <Link href="/support"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors">
                    <AlertTriangle className="w-4 h-4" /> Report Issue
                  </Link>
                </div>
              </div>
            </div>

            {/* Extend Modal */}
            {showExtend && (
              <div className="bg-white rounded-2xl border border-primary/20 shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif font-bold text-lg text-foreground">Extend Rental</h3>
                  <button onClick={() => setShowExtend(false)} className="text-muted-foreground hover:text-foreground text-xl leading-none">×</button>
                </div>
                <p className="text-sm text-muted-foreground mb-4">Current return: <strong>{ACTIVE_DRIVE.returnDate}</strong></p>
                <div className="flex items-center gap-4 mb-5">
                  <button onClick={() => setExtendDays(d => Math.max(1, d - 1))}
                    className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-lg font-bold hover:border-primary transition-colors">−</button>
                  <div className="flex-1 text-center">
                    <p className="font-mono text-3xl font-black text-primary">{extendDays}</p>
                    <p className="text-xs text-muted-foreground">day{extendDays > 1 ? "s" : ""}</p>
                  </div>
                  <button onClick={() => setExtendDays(d => Math.min(7, d + 1))}
                    className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-lg font-bold hover:border-primary transition-colors">+</button>
                </div>
                <div className="bg-muted/40 rounded-xl p-4 mb-5 flex justify-between">
                  <span className="text-sm text-muted-foreground">Additional cost</span>
                  <span className="font-mono font-black text-primary">₹{(extendDays * 4999).toLocaleString()}</span>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => setShowExtend(false)} className="flex-1 bg-primary hover:bg-accent text-primary-foreground rounded-xl h-11 font-bold">
                    <CheckCircle2 className="w-4 h-4 mr-2" /> Confirm Extension
                  </Button>
                  <Button variant="outline" onClick={() => setShowExtend(false)} className="rounded-xl h-11 border-border">Cancel</Button>
                </div>
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
              <h3 className="font-serif font-bold text-base text-foreground mb-4">Booking Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booking ID</span>
                  <span className="font-mono font-bold text-foreground">{ACTIVE_DRIVE.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-semibold">5 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Odometer</span>
                  <span className="font-semibold">{ACTIVE_DRIVE.odometer}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-semibold text-foreground">Total Paid</span>
                  <span className="font-mono font-black text-primary text-lg">₹{ACTIVE_DRIVE.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
              <h3 className="font-serif font-bold text-base text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-2">
                {[
                  { icon: Navigation, label: "Get Directions", href: "#" },
                  { icon: Phone, label: "Call Support", href: "tel:18001234567" },
                  { icon: AlertTriangle, label: "Report Issue", href: "/support" },
                  { icon: Shield, label: "View Insurance", href: "#" },
                ].map((a, i) => {
                  const Icon = a.icon;
                  return (
                    <a key={i} href={a.href}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors text-sm font-medium text-foreground group">
                      <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      {a.label}
                      <ArrowRight className="w-3.5 h-3.5 ml-auto text-muted-foreground/0 group-hover:text-muted-foreground transition-all" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="bg-secondary rounded-2xl p-5 text-white">
              <p className="text-[11px] font-bold text-primary uppercase tracking-widest mb-2">24/7 Helpline</p>
              <p className="font-mono font-black text-2xl text-white mb-1">1800-123-4567</p>
              <p className="text-white/50 text-xs">Free · Available around the clock</p>
            </div>
          </div>
        </div>
      )}

      {tab === "history" && (
        <div className="space-y-4">
          {PAST_DRIVES.map(d => (
            <div key={d.id} className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden hover:border-primary/30 transition-all group">
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-48 h-36 sm:h-auto overflow-hidden shrink-0">
                  <img src={d.img} alt={d.car} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-muted-foreground">{d.id}</span>
                      <span className="bg-muted text-muted-foreground text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Completed</span>
                    </div>
                    <h3 className="font-serif font-bold text-lg text-foreground">{d.car}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" /> {d.date} · {d.days} days
                    </p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < d.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">Your rating</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Total Paid</p>
                      <p className="font-mono font-black text-xl text-primary">₹{d.amount.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/bookings/${d.id}`}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-muted hover:bg-primary hover:text-white text-sm font-medium transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" /> Details
                      </Link>
                      <Link href="/cars"
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border hover:border-primary hover:text-primary text-sm font-medium transition-colors">
                        <RotateCcw className="w-3.5 h-3.5" /> Rebook
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
