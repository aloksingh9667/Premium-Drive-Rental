import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Car, Zap, Users, Mountain, Sun, Truck, Shield, Star, ChevronRight } from "lucide-react";

const CATEGORIES = [
  {
    name: "SUV",
    count: "120+",
    price: 2499,
    badge: "Most Popular",
    icon: Mountain,
    color: "from-emerald-600 to-teal-700",
    accent: "bg-emerald-500",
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
    color: "from-amber-700 to-yellow-800",
    accent: "bg-amber-500",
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
    color: "from-blue-700 to-indigo-800",
    accent: "bg-blue-500",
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
    color: "from-red-700 to-rose-800",
    accent: "bg-red-500",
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
    color: "from-cyan-700 to-sky-800",
    accent: "bg-cyan-400",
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
    color: "from-orange-700 to-amber-800",
    accent: "bg-orange-500",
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
    color: "from-violet-700 to-purple-800",
    accent: "bg-violet-500",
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
    color: "from-pink-700 to-rose-700",
    accent: "bg-pink-500",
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
    color: "from-slate-700 to-gray-800",
    accent: "bg-slate-500",
    img: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800&h=500&fit=crop&q=90",
    tags: ["Payload", "Towing", "Commercial"],
    desc: "Work hard and play harder on any terrain",
  },
];

const STATS = [
  { value: "500+", label: "Cars Available" },
  { value: "9", label: "Categories" },
  { value: "25K+", label: "Happy Customers" },
  { value: "50+", label: "Cities Covered" },
];

const COLLECTIONS = [
  {
    name: "Weekend Escape",
    desc: "Compact and fun cars for the perfect city weekend",
    cars: "30+ cars",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700&h=500&fit=crop&q=90",
    tag: "Popular",
  },
  {
    name: "Luxury Fleet",
    desc: "The finest vehicles for premium experiences",
    cars: "45+ cars",
    img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=700&h=500&fit=crop&q=90",
    tag: "Premium",
  },
  {
    name: "Mountain Explorer",
    desc: "Rugged SUVs built for the toughest terrains",
    cars: "28+ cars",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=700&h=500&fit=crop&q=90",
    tag: "Adventure",
  },
  {
    name: "Family Road Trip",
    desc: "Spacious, safe, and comfortable for the whole family",
    cars: "40+ cars",
    img: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=700&h=500&fit=crop&q=90",
    tag: "Family",
  },
];

export default function Categories() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="bg-[#fafafa] min-h-screen pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#0f0f10] min-h-[340px] md:min-h-[420px] flex flex-col justify-end">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&h=700&fit=crop&q=85"
          alt="Categories"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black/70 to-primary/20" />

        {/* Breadcrumb */}
        <div className="relative z-10 container mx-auto px-6 pb-10 pt-24">
          <div className="flex items-center gap-2 text-xs text-white/40 font-medium mb-5">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Categories</span>
          </div>
          <div className="max-w-2xl">
            <span className="inline-block bg-primary/20 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-4">
              Browse Fleet
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-[1.05] mb-4">
              Find Your Perfect<br />
              <span className="text-primary italic">Drive</span>
            </h1>
            <p className="text-white/60 text-base max-w-lg">
              From daily commutes to mountain expeditions — explore our curated fleet built for every journey.
            </p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-sm">
          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {STATS.map((s, i) => (
              <div key={i} className="px-6 py-4 text-center">
                <p className="font-mono text-2xl font-black text-primary">{s.value}</p>
                <p className="text-white/50 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CATEGORY GRID ────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-primary font-bold tracking-widest text-[11px] uppercase mb-2 block">All Categories</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Explore By Category</h2>
          </div>
          <Link href="/cars" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:text-accent transition-colors">
            View All Cars <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link
                key={i}
                href={`/cars?category=${cat.name.toLowerCase()}`}
                className="group relative overflow-hidden rounded-2xl bg-white border border-border shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 block"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-60 group-hover:opacity-70 transition-opacity`} />

                  {/* Badge */}
                  <span className={`absolute top-4 left-4 ${cat.accent} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full`}>
                    {cat.badge}
                  </span>

                  {/* Icon */}
                  <div className="absolute bottom-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Tags */}
                  <div className="absolute bottom-4 left-4 flex gap-1.5">
                    {cat.tags.map(tag => (
                      <span key={tag} className="bg-black/40 backdrop-blur-sm text-white/90 text-[10px] font-medium px-2 py-0.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-1.5">
                    <div>
                      <h3 className="font-serif font-bold text-xl text-foreground group-hover:text-primary transition-colors">{cat.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{cat.desc}</p>
                    </div>
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full ml-3 shrink-0">{cat.count}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-border">
                    <div>
                      <p className="text-[11px] text-muted-foreground">From</p>
                      <p className="font-mono font-black text-lg text-foreground">₹{cat.price.toLocaleString()}<span className="text-xs font-sans text-muted-foreground font-normal">/day</span></p>
                    </div>
                    <div className="flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:gap-3 transition-all">
                      Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
          <span className="text-primary font-bold tracking-widest text-[11px] uppercase mb-2 block">Handpicked For You</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Curated Collections</h2>
          <p className="text-muted-foreground mt-2 text-sm max-w-md">Thoughtfully assembled fleets for your specific journey needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COLLECTIONS.map((col, i) => (
            <Link
              key={i}
              href={`/cars?collection=${col.name.toLowerCase().replace(/ /g, "-")}`}
              className="group relative h-[260px] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow block"
            >
              <img
                src={col.img}
                alt={col.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
              <div className="absolute top-5 left-5">
                <span className="bg-white/20 backdrop-blur-sm border border-white/30 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {col.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-1">{col.name}</h3>
                    <p className="text-white/60 text-sm mb-1">{col.desc}</p>
                    <span className="text-primary text-xs font-bold">{col.cars}</span>
                  </div>
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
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
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x-0 md:divide-x divide-border">
            {[
              { icon: Shield, title: "No Hidden Charges", sub: "Transparent pricing always", color: "text-emerald-500" },
              { icon: Star, title: "4.9 Star Rated", sub: "Trusted by 25K+ users", color: "text-amber-500" },
              { icon: Users, title: "24/7 Support", sub: "Always here to help you", color: "text-blue-500" },
              { icon: ArrowRight, title: "Free Cancellation", sub: "Cancel up to 24hrs before", color: "text-violet-500" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-4 px-8 py-7">
                  <div className={`w-12 h-12 rounded-2xl bg-muted flex items-center justify-center shrink-0`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{item.title}</p>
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
        <div className="relative overflow-hidden bg-[#0f0f10] rounded-3xl px-8 py-12 md:px-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=400&fit=crop&q=80" className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
          <div className="relative z-10">
            <h3 className="font-serif text-3xl font-bold text-white mb-2">Can't find what you're looking for?</h3>
            <p className="text-white/60 text-sm">Browse our full fleet and filter by category, price, and more.</p>
          </div>
          <Link href="/cars" className="relative z-10 shrink-0 bg-primary hover:bg-accent text-white font-bold px-8 py-4 rounded-2xl text-sm transition-colors flex items-center gap-2">
            Browse All Cars <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
