import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, Star, CheckCircle2, Globe, TrendingUp, Sparkles } from "lucide-react";

const BRANDS = [
  {
    name: "Porsche",
    origin: "Germany",
    founded: 1931,
    cars: 6,
    rating: 4.9,
    reviews: 320,
    segment: "Sports & Luxury",
    logo: "P",
    logoColor: "#1a1a1a",
    accentColor: "#c41e3a",
    img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=900&h=600&fit=crop&q=90",
    featured: "911 Carrera S",
    price: 19999,
    badge: "Iconic",
    badgeBg: "bg-rose-500",
    desc: "The icon of sports car engineering, built for pure driving passion.",
    highlight: "Top Rated",
  },
  {
    name: "BMW",
    origin: "Germany",
    founded: 1916,
    cars: 18,
    rating: 4.8,
    reviews: 540,
    segment: "Premium",
    logo: "B",
    logoColor: "#1c69d4",
    accentColor: "#1c69d4",
    img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=900&h=600&fit=crop&q=90",
    featured: "BMW X5",
    price: 4999,
    badge: "Premium",
    badgeBg: "bg-blue-600",
    desc: "The ultimate driving machine — precision, performance, and luxury combined.",
    highlight: "Most Booked",
  },
  {
    name: "Mercedes",
    origin: "Germany",
    founded: 1926,
    cars: 22,
    rating: 4.9,
    reviews: 610,
    segment: "Luxury",
    logo: "M",
    logoColor: "#2d3748",
    accentColor: "#c0c0c0",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&h=600&fit=crop&q=90",
    featured: "C-Class",
    price: 3499,
    badge: "Luxury",
    badgeBg: "bg-gray-700",
    desc: "Where elegance meets innovation — the best or nothing.",
    highlight: "Editor's Choice",
  },
  {
    name: "Audi",
    origin: "Germany",
    founded: 1909,
    cars: 15,
    rating: 4.7,
    reviews: 445,
    segment: "Premium",
    logo: "A",
    logoColor: "#bb0a21",
    accentColor: "#bb0a21",
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&h=600&fit=crop&q=90",
    featured: "Audi A6",
    price: 3799,
    badge: "Technology",
    badgeBg: "bg-red-600",
    desc: "Vorsprung durch Technik — advancement through technology.",
    highlight: "Tech Leader",
  },
  {
    name: "Toyota",
    origin: "Japan",
    founded: 1937,
    cars: 30,
    rating: 4.6,
    reviews: 820,
    segment: "Reliable",
    logo: "T",
    logoColor: "#eb0a1e",
    accentColor: "#eb0a1e",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&h=600&fit=crop&q=90",
    featured: "Fortuner",
    price: 2499,
    badge: "Reliable",
    badgeBg: "bg-red-500",
    desc: "Built for those who demand reliability and lasting value.",
    highlight: "Best Value",
  },
  {
    name: "Hyundai",
    origin: "South Korea",
    founded: 1967,
    cars: 25,
    rating: 4.5,
    reviews: 690,
    segment: "Value",
    logo: "H",
    logoColor: "#002c5f",
    accentColor: "#002c5f",
    img: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=900&h=600&fit=crop&q=90",
    featured: "Creta",
    price: 1999,
    badge: "Best Value",
    badgeBg: "bg-indigo-600",
    desc: "Modern, feature-rich cars that redefine value for money.",
    highlight: "Budget Pick",
  },
  {
    name: "Land Rover",
    origin: "United Kingdom",
    founded: 1948,
    cars: 8,
    rating: 4.8,
    reviews: 280,
    segment: "Off-Road",
    logo: "L",
    logoColor: "#005a2b",
    accentColor: "#005a2b",
    img: "https://images.unsplash.com/photo-1562141989-c5c79ac8f576?w=900&h=600&fit=crop&q=90",
    featured: "Range Rover Evoque",
    price: 6999,
    badge: "Adventure",
    badgeBg: "bg-emerald-700",
    desc: "Born for adventure. Designed for distinction.",
    highlight: "Off-Road King",
  },
  {
    name: "Honda",
    origin: "Japan",
    founded: 1948,
    cars: 20,
    rating: 4.5,
    reviews: 510,
    segment: "Practical",
    logo: "H",
    logoColor: "#cc0000",
    accentColor: "#cc0000",
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&h=600&fit=crop&q=90",
    featured: "Honda City",
    price: 1699,
    badge: "Trusted",
    badgeBg: "bg-red-600",
    desc: "The power of dreams — dependable, innovative, and stylish.",
    highlight: "City Favourite",
  },
];

const STATS = [
  { value: "8+", label: "Partner Brands", icon: "🏆" },
  { value: "144+", label: "Total Cars", icon: "🚗" },
  { value: "4.7★", label: "Average Rating", icon: "⭐" },
  { value: "25K+", label: "Happy Renters", icon: "😊" },
];

const SEGMENTS = ["All", "Luxury", "Premium", "Sports & Luxury", "Reliable", "Value", "Off-Road", "Practical"];

export default function BrandsPage() {
  const [activeSegment, setActiveSegment] = useState("All");

  const filtered = activeSegment === "All"
    ? BRANDS
    : BRANDS.filter(b => b.segment === activeSegment);

  return (
    <div className="bg-[#f8f8f8] min-h-screen pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#080810] min-h-[440px] flex flex-col justify-end">
        {/* Mosaic background with brand car images */}
        <div className="absolute inset-0 grid grid-cols-4 gap-0.5 opacity-25">
          {BRANDS.slice(0, 4).map((b, i) => (
            <img key={i} src={b.img} alt={b.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/80 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080810] via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative z-10 container mx-auto px-6 pb-14 pt-28">
          <div className="flex items-center gap-2 text-xs text-white/40 font-medium mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Brands</span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/40 text-primary text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full">
              <Globe className="w-3 h-3" /> World-Class Fleet
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-5 leading-[1.02]">
            Legendary Brands,<br />
            <span className="text-primary italic">One Platform</span>
          </h1>
          <p className="text-white/55 text-base md:text-lg max-w-xl leading-relaxed">
            Drive vehicles from the world's most prestigious manufacturers — all vetted, maintained, and ready for your journey.
          </p>
        </div>

        {/* Stats */}
        <div className="relative z-10 border-t border-white/10 bg-white/5 backdrop-blur-md">
          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {STATS.map((s, i) => (
              <div key={i} className="px-6 py-5 text-center">
                <div className="flex items-center justify-center gap-2 mb-0.5">
                  <p className="font-mono text-2xl md:text-3xl font-black text-primary">{s.value}</p>
                </div>
                <p className="text-white/50 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FILTER TABS ──────────────────────────────────────────────── */}
      <div className="sticky top-[64px] z-30 bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-1.5 overflow-x-auto py-3.5 scrollbar-none">
            {SEGMENTS.map(seg => (
              <button
                key={seg}
                onClick={() => setActiveSegment(seg)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeSegment === seg
                    ? "bg-primary text-white shadow-md shadow-primary/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {seg}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── BRAND GRID ───────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((brand) => (
            <Link
              key={brand.name}
              href={`/cars?brand=${brand.name.toLowerCase().replace(" ", "-")}`}
              className="group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 block hover:border-transparent hover:ring-2 hover:ring-primary/20"
            >
              {/* Car image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                {/* Brand logo badge */}
                <div
                  className="absolute top-4 left-4 w-13 h-13 w-[52px] h-[52px] rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-xl border-2 border-white/25"
                  style={{ backgroundColor: brand.logoColor }}
                >
                  {brand.logo}
                </div>

                {/* Badge */}
                <span className={`absolute top-4 right-4 ${brand.badgeBg} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md`}>
                  {brand.badge}
                </span>

                {/* Highlight tag */}
                <div className="absolute bottom-14 left-4">
                  <span className="inline-flex items-center gap-1 bg-primary/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    <Sparkles className="w-2.5 h-2.5" /> {brand.highlight}
                  </span>
                </div>

                {/* Brand name & origin */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-white font-serif text-xl font-bold leading-tight">{brand.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Globe className="w-3 h-3 text-white/50" />
                        <p className="text-white/60 text-xs">{brand.origin} · Est. {brand.founded}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-white/15 backdrop-blur-sm px-2.5 py-1.5 rounded-xl border border-white/20">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="text-white text-xs font-bold">{brand.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                <p className="text-muted-foreground text-xs leading-relaxed mb-5">{brand.desc}</p>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-muted/60 rounded-xl p-3 text-center">
                    <p className="font-mono font-black text-base text-foreground">{brand.cars}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Cars</p>
                  </div>
                  <div className="bg-muted/60 rounded-xl p-3 text-center">
                    <p className="font-mono font-black text-base text-foreground flex items-center justify-center gap-0.5">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />{brand.rating}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{brand.reviews} reviews</p>
                  </div>
                  <div className="bg-muted/60 rounded-xl p-3 text-center">
                    <p className="text-[11px] font-bold text-foreground leading-tight">{brand.segment}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Segment</p>
                  </div>
                </div>

                {/* Verified badge */}
                <div className="flex items-center gap-2 mb-4 bg-emerald-50 rounded-xl px-3 py-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-xs text-emerald-700 font-medium">Factory certified & fully insured</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-[11px] text-muted-foreground">Featured: <span className="text-foreground font-semibold">{brand.featured}</span></p>
                    <p className="font-mono font-black text-xl text-primary mt-0.5">₹{brand.price.toLocaleString()}<span className="text-xs font-sans text-muted-foreground font-normal">/day</span></p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-4 py-2.5 rounded-xl group-hover:bg-accent transition-all shadow-md shadow-primary/20">
                    View Fleet <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── PARTNERSHIP BANNER ───────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-16">
        <div className="relative overflow-hidden bg-[#080810] rounded-3xl p-10 md:p-16 text-center">
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&h=400&fit=crop&q=80" className="absolute inset-0 w-full h-full object-cover opacity-15" referrerPolicy="no-referrer" alt="" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-5">
              <span className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-primary text-[11px] font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                <TrendingUp className="w-3.5 h-3.5" /> Official Partners
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              All Cars Are Factory-Certified<br /><span className="text-primary">&amp; Fully Insured</span>
            </h2>
            <p className="text-white/55 text-sm max-w-xl mx-auto mb-10 leading-relaxed">
              Every vehicle goes through a rigorous 150-point inspection before listing. Drive with complete peace of mind.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {["150-Point Inspection", "GPS Tracked", "24/7 Roadside Help", "Insurance Included", "Clean & Sanitized"].map(f => (
                <span key={f} className="flex items-center gap-1.5 bg-white/10 border border-white/15 text-white/80 text-xs px-4 py-2 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {f}
                </span>
              ))}
            </div>
            <Link href="/cars" className="inline-flex items-center gap-2 bg-primary text-white font-bold px-10 py-4 rounded-2xl text-sm hover:bg-accent transition-all hover:scale-105 shadow-xl shadow-primary/30">
              Explore Full Fleet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
