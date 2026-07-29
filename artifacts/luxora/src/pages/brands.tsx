import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, Star, Car, TrendingUp } from "lucide-react";

const BRANDS = [
  {
    name: "Porsche",
    origin: "Germany",
    founded: 1931,
    cars: 6,
    rating: 4.9,
    segment: "Sports & Luxury",
    logo: "P",
    color: "#1a1a1a",
    accent: "#c41e3a",
    img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=800&h=500&fit=crop&q=90",
    featured: "911 Carrera S",
    price: 19999,
    badge: "Iconic",
    desc: "The icon of sports car engineering, built for pure driving passion.",
  },
  {
    name: "BMW",
    origin: "Germany",
    founded: 1916,
    cars: 18,
    rating: 4.8,
    segment: "Premium",
    logo: "B",
    color: "#1c69d4",
    accent: "#1c69d4",
    img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=800&h=500&fit=crop&q=90",
    featured: "BMW X5",
    price: 4999,
    badge: "Premium",
    desc: "The ultimate driving machine — precision, performance, and luxury combined.",
  },
  {
    name: "Mercedes",
    origin: "Germany",
    founded: 1926,
    cars: 22,
    rating: 4.9,
    segment: "Luxury",
    logo: "M",
    color: "#2d3748",
    accent: "#c0c0c0",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=500&fit=crop&q=90",
    featured: "C-Class",
    price: 3499,
    badge: "Luxury",
    desc: "Where elegance meets innovation — the best or nothing.",
  },
  {
    name: "Audi",
    origin: "Germany",
    founded: 1909,
    cars: 15,
    rating: 4.7,
    segment: "Premium",
    logo: "A",
    color: "#bb0a21",
    accent: "#bb0a21",
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop&q=90",
    featured: "Audi A6",
    price: 3799,
    badge: "Technology",
    desc: "Vorsprung durch Technik — advancement through technology.",
  },
  {
    name: "Toyota",
    origin: "Japan",
    founded: 1937,
    cars: 30,
    rating: 4.6,
    segment: "Reliable",
    logo: "T",
    color: "#eb0a1e",
    accent: "#eb0a1e",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=500&fit=crop&q=90",
    featured: "Fortuner",
    price: 2499,
    badge: "Reliable",
    desc: "Built for those who demand reliability and lasting value.",
  },
  {
    name: "Hyundai",
    origin: "South Korea",
    founded: 1967,
    cars: 25,
    rating: 4.5,
    segment: "Value",
    logo: "H",
    color: "#002c5f",
    accent: "#002c5f",
    img: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=800&h=500&fit=crop&q=90",
    featured: "Creta",
    price: 1999,
    badge: "Best Value",
    desc: "Modern, feature-rich cars that redefine value for money.",
  },
  {
    name: "Land Rover",
    origin: "United Kingdom",
    founded: 1948,
    cars: 8,
    rating: 4.8,
    segment: "Off-Road",
    logo: "L",
    color: "#005a2b",
    accent: "#005a2b",
    img: "https://images.unsplash.com/photo-1562141989-c5c79ac8f576?w=800&h=500&fit=crop&q=90",
    featured: "Range Rover Evoque",
    price: 6999,
    badge: "Adventure",
    desc: "Born for adventure. Designed for distinction.",
  },
  {
    name: "Honda",
    origin: "Japan",
    founded: 1948,
    cars: 20,
    rating: 4.5,
    segment: "Practical",
    logo: "H",
    color: "#cc0000",
    accent: "#cc0000",
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=500&fit=crop&q=90",
    featured: "Honda City",
    price: 1699,
    badge: "Trusted",
    desc: "The power of dreams — dependable, innovative, and stylish.",
  },
];

const STATS = [
  { value: "8+", label: "Partner Brands" },
  { value: "144+", label: "Total Cars" },
  { value: "4.7★", label: "Average Rating" },
  { value: "1937", label: "Earliest Brand Founded" },
];

const SEGMENTS = ["All", "Luxury", "Premium", "Sports & Luxury", "Reliable", "Value", "Off-Road", "Practical"];

export default function BrandsPage() {
  const [activeSegment, setActiveSegment] = useState("All");
  const [hoveredBrand, setHoveredBrand] = useState<number | null>(null);

  const filtered = activeSegment === "All"
    ? BRANDS
    : BRANDS.filter(b => b.segment === activeSegment);

  return (
    <div className="bg-[#fafafa] min-h-screen pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#0f0f10] min-h-[380px] flex flex-col justify-end">
        <div className="absolute inset-0 grid grid-cols-4 gap-0 opacity-20">
          {BRANDS.slice(0, 4).map((b, i) => (
            <img key={i} src={b.img} alt={b.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black/85 to-primary/15" />

        <div className="relative z-10 container mx-auto px-6 pb-12 pt-24">
          <div className="flex items-center gap-2 text-xs text-white/40 font-medium mb-5">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Brands</span>
          </div>
          <span className="inline-block bg-primary/20 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-5">
            World-Class Fleet
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4 leading-[1.05]">
            Legendary Brands,<br />
            <span className="text-primary italic">One Platform</span>
          </h1>
          <p className="text-white/60 text-base max-w-xl">
            Drive vehicles from the world's most prestigious manufacturers — all vetted, maintained, and ready for your journey.
          </p>
        </div>

        {/* Stats */}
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

      {/* ── FILTER TABS ──────────────────────────────────────────────── */}
      <div className="sticky top-[64px] z-30 bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
            {SEGMENTS.map(seg => (
              <button
                key={seg}
                onClick={() => setActiveSegment(seg)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeSegment === seg
                    ? "bg-primary text-white shadow-md"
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
          {filtered.map((brand, i) => (
            <Link
              key={brand.name}
              href={`/cars?brand=${brand.name.toLowerCase().replace(" ", "-")}`}
              className="group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 block"
              onMouseEnter={() => setHoveredBrand(i)}
              onMouseLeave={() => setHoveredBrand(null)}
            >
              {/* Car image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Brand logo badge */}
                <div
                  className="absolute top-4 left-4 w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg border-2 border-white/20"
                  style={{ backgroundColor: brand.color }}
                >
                  {brand.logo}
                </div>

                {/* Badge */}
                <span
                  className="absolute top-4 right-4 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                  style={{ backgroundColor: brand.accent }}
                >
                  {brand.badge}
                </span>

                {/* Featured car & origin */}
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-serif text-lg font-bold">{brand.name}</p>
                  <p className="text-white/60 text-xs">{brand.origin} · Est. {brand.founded}</p>
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                <p className="text-muted-foreground text-xs leading-relaxed mb-4">{brand.desc}</p>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <p className="font-mono font-black text-base text-foreground">{brand.cars}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Cars</p>
                  </div>
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <p className="font-mono font-black text-base text-foreground flex items-center justify-center gap-0.5">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />{brand.rating}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Rating</p>
                  </div>
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <p className="text-[11px] font-bold text-foreground leading-tight">{brand.segment}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Segment</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-[11px] text-muted-foreground">Featured: <span className="text-foreground font-medium">{brand.featured}</span></p>
                    <p className="font-mono font-black text-lg text-primary">₹{brand.price.toLocaleString()}<span className="text-xs font-sans text-muted-foreground font-normal">/day</span></p>
                  </div>
                  <div className="flex items-center gap-1.5 text-primary text-sm font-bold group-hover:gap-3 transition-all">
                    View Fleet <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── PARTNERSHIP BANNER ───────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-16">
        <div className="relative overflow-hidden bg-[#0f0f10] rounded-3xl p-10 md:p-14 text-center">
          <div className="absolute inset-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&h=400&fit=crop&q=80" className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black" />
          <div className="relative z-10">
            <span className="inline-block bg-primary/20 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5">Official Partners</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">
              All Cars Are Factory-Certified<br />& Fully Insured
            </h2>
            <p className="text-white/60 text-sm max-w-xl mx-auto mb-8">
              Every vehicle in our fleet goes through a rigorous 150-point inspection before being listed. Drive with complete confidence.
            </p>
            <Link href="/cars" className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-2xl text-sm hover:bg-accent transition-colors">
              Explore Full Fleet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
