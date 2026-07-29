import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Car, Zap, Users, Mountain, Sun, Truck, Shield, Star, ChevronRight, Sparkles, TrendingUp } from "lucide-react";

const CATEGORIES = [
  {
    name: "SUV",
    count: "120+",
    price: 2499,
    badge: "Most Popular",
    icon: Mountain,
    gradient: "from-emerald-900/80 via-teal-800/60 to-transparent",
    badgeColor: "bg-emerald-500",
    ring: "hover:ring-emerald-400/40",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=500&fit=crop&q=90",
    tags: ["4WD", "7 Seats", "High Ground"],
    desc: "Dominate every terrain with commanding presence",
  },
  {
    name: "Luxury",
    count: "80+",
    price: 4999,
    badge: "Premium",
    icon: Star,
    gradient: "from-amber-900/80 via-yellow-800/60 to-transparent",
    badgeColor: "bg-amber-500",
    ring: "hover:ring-amber-400/40",
    img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=800&h=500&fit=crop&q=90",
    tags: ["First Class", "Chauffeur", "Premium"],
    desc: "Arrive in style with world-class comfort",
  },
  {
    name: "Sedan",
    count: "150+",
    price: 1999,
    badge: "Best Value",
    icon: Car,
    gradient: "from-blue-900/80 via-indigo-800/60 to-transparent",
    badgeColor: "bg-blue-500",
    ring: "hover:ring-blue-400/40",
    img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&h=500&fit=crop&q=90",
    tags: ["Fuel Efficient", "Comfortable", "City"],
    desc: "Smooth, elegant and perfect for every occasion",
  },
  {
    name: "Sports",
    count: "50+",
    price: 6999,
    badge: "Thrilling",
    icon: Zap,
    gradient: "from-red-900/80 via-rose-800/60 to-transparent",
    badgeColor: "bg-red-500",
    ring: "hover:ring-red-400/40",
    img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=800&h=500&fit=crop&q=90",
    tags: ["High Performance", "Turbo", "Sport Mode"],
    desc: "Unleash the thrill of pure driving performance",
  },
  {
    name: "Electric",
    count: "50+",
    price: 2299,
    badge: "Eco",
    icon: Zap,
    gradient: "from-cyan-900/80 via-sky-800/60 to-transparent",
    badgeColor: "bg-cyan-500",
    ring: "hover:ring-cyan-400/40",
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=500&fit=crop&q=90",
    tags: ["Zero Emission", "Fast Charging", "Silent"],
    desc: "Drive the future, leave no carbon behind",
  },
  {
    name: "Off Road",
    count: "40+",
    price: 3499,
    badge: "Adventure",
    icon: Mountain,
    gradient: "from-orange-900/80 via-amber-800/60 to-transparent",
    badgeColor: "bg-orange-500",
    ring: "hover:ring-orange-400/40",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=500&fit=crop&q=90",
    tags: ["Rugged", "4x4", "All Terrain"],
    desc: "Conquer the wild with unstoppable power",
  },
  {
    name: "Family",
    count: "60+",
    price: 2199,
    badge: "Spacious",
    icon: Users,
    gradient: "from-violet-900/80 via-purple-800/60 to-transparent",
    badgeColor: "bg-violet-500",
    ring: "hover:ring-violet-400/40",
    img: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=500&fit=crop&q=90",
    tags: ["8 Seats", "Child Safety", "Minivan"],
    desc: "Space, safety and comfort for the whole family",
  },
  {
    name: "Convertible",
    count: "25+",
    price: 4199,
    badge: "Open Air",
    icon: Sun,
    gradient: "from-pink-900/80 via-rose-800/60 to-transparent",
    badgeColor: "bg-pink-500",
    ring: "hover:ring-pink-400/40",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=500&fit=crop&q=90",
    tags: ["Open Top", "Summer", "Beach Drive"],
    desc: "Feel the breeze and the freedom of open roads",
  },
  {
    name: "Pickup",
    count: "20+",
    price: 3199,
    badge: "Utility",
    icon: Truck,
    gradient: "from-slate-900/80 via-gray-800/60 to-transparent",
    badgeColor: "bg-slate-500",
    ring: "hover:ring-slate-400/40",
    img: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800&h=500&fit=crop&q=90",
    tags: ["Payload", "Towing", "Commercial"],
    desc: "Work hard and play harder on any terrain",
  },
];

const STATS = [
  { value: "500+", label: "Cars Available", icon: Car },
  { value: "9", label: "Categories", icon: Sparkles },
  { value: "25K+", label: "Happy Customers", icon: Users },
  { value: "50+", label: "Cities Covered", icon: TrendingUp },
];

const COLLECTIONS = [
  {
    name: "Weekend Escape",
    desc: "Compact and fun cars for the perfect city weekend",
    cars: "30+ cars",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700&h=500&fit=crop&q=90",
    tag: "🌆 Popular",
    color: "from-indigo-900/90",
  },
  {
    name: "Luxury Fleet",
    desc: "The finest vehicles for premium experiences",
    cars: "45+ cars",
    img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=700&h=500&fit=crop&q=90",
    tag: "✨ Premium",
    color: "from-amber-900/90",
  },
  {
    name: "Mountain Explorer",
    desc: "Rugged SUVs built for the toughest terrains",
    cars: "28+ cars",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=700&h=500&fit=crop&q=90",
    tag: "⛰️ Adventure",
    color: "from-emerald-900/90",
  },
  {
    name: "Family Road Trip",
    desc: "Spacious, safe, and comfortable for the whole family",
    cars: "40+ cars",
    img: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=700&h=500&fit=crop&q=90",
    tag: "👨‍👩‍👧 Family",
    color: "from-violet-900/90",
  },
];

export default function Categories() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="bg-[#f8f8f8] min-h-screen pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#080810] min-h-[420px] md:min-h-[500px] flex flex-col justify-end">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&h=800&fit=crop&q=90"
          alt="Categories"
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Multi-layer gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/60 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080810] via-transparent to-transparent" />

        {/* Decorative grid lines */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative z-10 container mx-auto px-6 pb-14 pt-28">
          <div className="flex items-center gap-2 text-xs text-white/40 font-medium mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Categories</span>
          </div>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/40 text-primary text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full">
                <Sparkles className="w-3 h-3" /> Browse Fleet
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-[1.02] mb-5">
              Find Your<br />
              <span className="text-primary italic">Perfect Drive</span>
            </h1>
            <p className="text-white/55 text-base md:text-lg max-w-xl leading-relaxed">
              From daily commutes to mountain expeditions — explore 9 curated categories built for every journey and every soul.
            </p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 border-t border-white/10 bg-white/5 backdrop-blur-md">
          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {STATS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="px-6 py-5 text-center group">
                  <div className="flex items-center justify-center gap-2 mb-0.5">
                    <p className="font-mono text-2xl md:text-3xl font-black text-primary">{s.value}</p>
                  </div>
                  <p className="text-white/50 text-xs">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── CATEGORY GRID ────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-primary font-bold tracking-widest text-[11px] uppercase mb-3 block">
              <span className="w-6 h-px bg-primary inline-block" /> All Categories
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Explore By Category</h2>
            <p className="text-muted-foreground text-sm mt-2">Choose the driving experience that suits your journey</p>
          </div>
          <Link href="/cars" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors bg-primary/10 hover:bg-primary/15 px-4 py-2 rounded-xl">
            View All Cars <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            const isHovered = hovered === i;
            return (
              <Link
                key={i}
                href={`/cars?category=${cat.name.toLowerCase()}`}
                className={`group relative overflow-hidden rounded-2xl bg-white border border-border shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 block ring-2 ring-transparent ${cat.ring} hover:border-transparent`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} opacity-70 group-hover:opacity-85 transition-opacity`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60" />

                  {/* Badge */}
                  <span className={`absolute top-4 left-4 ${cat.badgeColor} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg`}>
                    {cat.badge}
                  </span>

                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/15 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/25 group-hover:bg-white/25 transition-colors">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Tags */}
                  <div className="absolute bottom-4 left-4 flex gap-1.5 flex-wrap">
                    {cat.tags.map(tag => (
                      <span key={tag} className="bg-black/50 backdrop-blur-sm text-white/90 text-[10px] font-medium px-2.5 py-1 rounded-full border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Car count badge */}
                  <div className="absolute bottom-4 right-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                      {cat.count}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-serif font-bold text-xl text-foreground group-hover:text-primary transition-colors">{cat.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{cat.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 mt-3 border-t border-border">
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Starting from</p>
                      <p className="font-mono font-black text-xl text-foreground mt-0.5">₹{cat.price.toLocaleString()}<span className="text-xs font-sans text-muted-foreground font-normal">/day</span></p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-4 py-2 rounded-xl group-hover:bg-accent transition-colors">
                      Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── CURATED COLLECTIONS ──────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-24">
        <div className="mb-10">
          <span className="inline-flex items-center gap-1.5 text-primary font-bold tracking-widest text-[11px] uppercase mb-3 block">
            <span className="w-6 h-px bg-primary inline-block" /> Handpicked For You
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Curated Collections</h2>
          <p className="text-muted-foreground mt-2 text-sm max-w-md">Thoughtfully assembled fleets for your specific journey needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {COLLECTIONS.map((col, i) => (
            <Link
              key={i}
              href={`/cars?collection=${col.name.toLowerCase().replace(/ /g, "-")}`}
              className="group relative h-[280px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 block"
            >
              <img
                src={col.img}
                alt={col.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${col.color} via-black/30 to-transparent`} />

              <div className="absolute top-5 left-5">
                <span className="bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-bold px-4 py-1.5 rounded-full">
                  {col.tag}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-1.5">{col.name}</h3>
                    <p className="text-white/60 text-sm mb-2">{col.desc}</p>
                    <span className="text-primary text-xs font-bold bg-primary/20 px-3 py-1 rounded-full">{col.cars}</span>
                  </div>
                  <div className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-accent transition-all shadow-lg shadow-primary/40">
                    <ArrowRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── TRUST BADGES ─────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-16">
        <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
            {[
              { icon: Shield, title: "No Hidden Charges", sub: "Transparent pricing always", color: "text-emerald-500", bg: "bg-emerald-50" },
              { icon: Star, title: "4.9 Star Rated", sub: "Trusted by 25K+ users", color: "text-amber-500", bg: "bg-amber-50" },
              { icon: Users, title: "24/7 Support", sub: "Always here to help you", color: "text-blue-500", bg: "bg-blue-50" },
              { icon: ArrowRight, title: "Free Cancellation", sub: "Cancel up to 24hrs before", color: "text-violet-500", bg: "bg-violet-50" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-4 px-8 py-8">
                  <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-12">
        <div className="relative overflow-hidden bg-[#080810] rounded-3xl px-8 py-14 md:px-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&h=400&fit=crop&q=80" className="absolute inset-0 w-full h-full object-cover opacity-20" referrerPolicy="no-referrer" alt="" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          <div className="relative z-10">
            <p className="text-primary text-[11px] font-bold uppercase tracking-widest mb-2">Still Searching?</p>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-2">Can't find what you're looking for?</h3>
            <p className="text-white/55 text-sm">Browse our full fleet and filter by category, price, and more.</p>
          </div>
          <Link href="/cars" className="relative z-10 shrink-0 bg-primary hover:bg-accent text-white font-bold px-8 py-4 rounded-2xl text-sm transition-all hover:scale-105 flex items-center gap-2 shadow-xl shadow-primary/30">
            Browse All Cars <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
