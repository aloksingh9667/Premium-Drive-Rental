import { Link } from "wouter";
import { ArrowRight, Tag, Clock, Heart, Zap, Users, Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const OFFERS = [
  {
    tag: "20% OFF",
    title: "Weekend Special",
    desc: "Get 20% off on all cars for weekend bookings.",
    validity: "Valid till 31 May 2024",
    code: "WEEKEND20",
    color: "bg-amber-50 border-amber-200",
    badgeColor: "bg-amber-500",
  },
  {
    tag: "15% OFF",
    title: "Long Drive Offer",
    desc: "Get 15% off on bookings above 7 days.",
    validity: "Valid till 15 Jun 2024",
    code: "LONGDRIVE15",
    color: "bg-green-50 border-green-200",
    badgeColor: "bg-green-500",
  },
  {
    tag: "10% OFF",
    title: "New User Offer",
    desc: "Get 10% off on your first booking with us.",
    validity: "Valid till 30 Jun 2024",
    code: "NEWUSER10",
    color: "bg-blue-50 border-blue-200",
    badgeColor: "bg-blue-500",
  },
  {
    tag: "25% OFF",
    title: "Luxury Car Offer",
    desc: "Enjoy 25% off on selected luxury car category.",
    validity: "Valid till 30 May 2024",
    code: "REFERR20",
    color: "bg-purple-50 border-purple-200",
    badgeColor: "bg-purple-500",
  },
  {
    tag: "Flat ₹500 OFF",
    title: "Refer & Earn",
    desc: "Refer a friend and both get Flat ₹500 off.",
    validity: "Valid till 30 Jun 2024",
    code: "REFER500",
    color: "bg-rose-50 border-rose-200",
    badgeColor: "bg-rose-500",
  },
];

const OFFER_CATS = [
  { icon: Tag, label: "All Offers", count: 20 },
  { icon: Zap, label: "SUV Offers", count: 10 },
  { icon: Star, label: "Luxury Offers", count: 8 },
  { icon: Clock, label: "Long Drive Offers", count: 6 },
  { icon: Users, label: "New User Offers", count: 5 },
  { icon: Heart, label: "Seasonal Offers", count: 7 },
];

export default function OffersPage() {
  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-secondary flex items-center">
        <img
          src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1400&h=600&fit=crop&q=80"
          alt="Exclusive Offers"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        {/* Big discount badge */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center justify-center bg-primary/90 text-primary-foreground rounded-2xl w-44 h-44 text-center shadow-2xl border-4 border-white/20 backdrop-blur-sm">
          <span className="text-xs font-bold uppercase tracking-wider mb-1">UP TO</span>
          <span className="text-5xl font-black">40%</span>
          <span className="text-lg font-bold">OFF</span>
          <span className="text-[10px] font-semibold mt-1 tracking-wide uppercase opacity-90">On Selected Cars</span>
        </div>
        <div className="relative z-10 container mx-auto px-6 md:px-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Exclusive Offers</h1>
          <p className="text-white/70 text-base md:text-lg mb-8 max-w-md">
            Grab the best deals and discounts on premium self drive cars.
          </p>
          <Button asChild className="bg-primary hover:bg-accent text-primary-foreground rounded-full px-8 h-12">
            <Link href="/cars">View All Cars <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
        </div>
      </div>

      {/* Top Offers */}
      <section className="container mx-auto px-4 mt-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Handpicked Deals</span>
            <h2 className="font-serif text-3xl font-bold text-foreground">Top Offers For You</h2>
          </div>
          <Link href="/cars" className="hidden md:flex items-center text-primary font-medium hover:text-accent text-sm group">
            View All Offers <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="flex overflow-x-auto pb-4 -mx-4 px-4 gap-5 snap-x snap-mandatory">
          {OFFERS.map((offer, i) => (
            <div key={i} className={`min-w-[260px] rounded-2xl border p-5 shadow-sm hover:shadow-md transition-shadow snap-start ${offer.color} flex flex-col gap-3`}>
              <div className="flex justify-between items-start">
                <span className={`text-white text-xs font-bold px-2 py-1 rounded-lg ${offer.badgeColor}`}>{offer.tag}</span>
                <button className="text-muted-foreground hover:text-destructive transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-foreground mb-1">{offer.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{offer.desc}</p>
              </div>
              <div className="mt-auto">
                <p className="text-xs text-muted-foreground mb-3">{offer.validity}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-white/70 border border-dashed border-foreground/30 rounded-lg px-3 py-2 text-center">
                    <span className="font-mono text-xs font-bold tracking-widest text-foreground">{offer.code}</span>
                  </div>
                  <Button size="sm" className="bg-secondary hover:bg-secondary/80 text-white rounded-lg px-3 text-xs h-9">
                    Apply
                  </Button>
                </div>
              </div>
              <Link href="/cars" className="inline-flex items-center text-primary text-xs font-medium hover:text-accent transition-colors mt-1">
                View Details <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Mega Sale Banner */}
      <section className="container mx-auto px-4 mt-16">
        <div className="relative rounded-3xl overflow-hidden bg-secondary min-h-[220px] flex items-center">
          <img
            src="https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=1200&h=400&fit=crop&q=80"
            alt="Mega Sale"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="relative z-10 flex items-center justify-between w-full px-8 md:px-16 py-10 gap-8 flex-wrap">
            <div>
              <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">Limited Time Deal</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-2">Mega Summer Sale</h2>
              <p className="text-white/70 text-sm md:text-base mb-6 max-w-sm">
                Up to 40% off on premium cars. Make your summer road trips memorable.
              </p>
              <Button asChild className="bg-primary hover:bg-accent text-primary-foreground rounded-full px-8 h-12">
                <Link href="/cars">Book Now <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </div>
            <div className="flex flex-col items-center justify-center bg-primary/90 rounded-2xl w-40 h-40 text-center border-4 border-white/10 shrink-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-foreground/80 mb-0.5">UP TO</span>
              <span className="text-5xl font-black text-primary-foreground">40%</span>
              <span className="text-lg font-bold text-primary-foreground">OFF</span>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Categories */}
      <section className="container mx-auto px-4 mt-16">
        <div className="mb-8">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Browse by Type</span>
          <h2 className="font-serif text-3xl font-bold text-foreground">Offer Categories</h2>
          <p className="text-muted-foreground mt-1 text-sm">Find offers based on your preferences</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {OFFER_CATS.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <button key={i} className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all hover:border-primary hover:shadow-md ${i === 0 ? "bg-primary/5 border-primary" : "bg-white border-border"}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${i === 0 ? "bg-primary/15" : "bg-muted"}`}>
                  <Icon className={`w-6 h-6 ${i === 0 ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div className="text-center">
                  <p className="font-medium text-sm text-foreground">{cat.label}</p>
                  <p className="text-xs text-muted-foreground">{cat.count} Offers</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Don't miss any */}
      <section className="container mx-auto px-4 mt-16">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground mb-1">Don't Miss Any Offers!</h3>
            <p className="text-muted-foreground text-sm">Subscribe to get the latest offers and exciting deals.</p>
          </div>
          <div className="flex w-full md:w-auto">
            <input type="email" placeholder="Enter your email address" className="bg-white border border-border text-foreground placeholder:text-muted-foreground px-4 py-3 rounded-l-xl outline-none text-sm flex-1 md:w-72" />
            <Button className="bg-primary text-primary-foreground hover:bg-accent rounded-l-none rounded-r-xl px-6">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
