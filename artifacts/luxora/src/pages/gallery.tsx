import { useState, useEffect, useCallback } from "react";
import { ChevronRight, X, ZoomIn, Heart, ArrowLeft, ArrowRight, Camera, Grid3x3, Layers } from "lucide-react";
import { Link } from "wouter";

const FILTERS = ["All", "SUV", "Luxury", "Sports", "Sedan", "Electric", "Convertible"];

const GALLERY = [
  { id: 1,  src: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=600&h=400&fit=crop&q=85", title: "Porsche 911 Carrera S", brand: "Porsche", cat: "Sports" },
  { id: 2,  src: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop&q=85", title: "Mercedes C-Class", brand: "Mercedes", cat: "Luxury" },
  { id: 3,  src: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=600&h=400&fit=crop&q=85", title: "BMW X5", brand: "BMW", cat: "SUV" },
  { id: 4,  src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop&q=85", title: "Aston Martin Vantage", brand: "Aston Martin", cat: "Convertible" },
  { id: 5,  src: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop&q=85", title: "Audi A6", brand: "Audi", cat: "Sedan" },
  { id: 6,  src: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop&q=85", title: "Tesla Model 3", brand: "Tesla", cat: "Electric" },
  { id: 7,  src: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop&q=85", title: "Toyota Fortuner", brand: "Toyota", cat: "SUV" },
  { id: 8,  src: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop&q=85", title: "Range Rover Sport", brand: "Land Rover", cat: "SUV" },
  { id: 9,  src: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&h=400&fit=crop&q=85", title: "Lamborghini Urus", brand: "Lamborghini", cat: "Sports" },
  { id: 10, src: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop&q=85", title: "Honda City", brand: "Honda", cat: "Sedan" },
  { id: 11, src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop&q=85", title: "Chevrolet Camaro", brand: "Chevrolet", cat: "Convertible" },
  { id: 12, src: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=600&h=400&fit=crop&q=85", title: "Hyundai Creta", brand: "Hyundai", cat: "SUV" },
  { id: 13, src: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop&q=85", title: "Ferrari 488 Spider", brand: "Ferrari", cat: "Convertible" },
  { id: 14, src: "https://images.unsplash.com/photo-1591293836027-8d2bb35d3e14?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1591293836027-8d2bb35d3e14?w=600&h=400&fit=crop&q=85", title: "Mercedes S-Class", brand: "Mercedes", cat: "Luxury" },
  { id: 15, src: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=1200&h=800&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=600&h=400&fit=crop&q=85", title: "BMW 5 Series", brand: "BMW", cat: "Sedan" },
];

const CAT_COLORS: Record<string, string> = {
  Sports: "bg-red-500",
  Luxury: "bg-amber-500",
  SUV: "bg-emerald-500",
  Sedan: "bg-blue-500",
  Electric: "bg-cyan-500",
  Convertible: "bg-pink-500",
};

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [viewMode, setViewMode] = useState<"masonry" | "grid">("masonry");

  const filtered = activeFilter === "All" ? GALLERY : GALLERY.filter(g => g.cat === activeFilter);
  const currentIdx = lightbox !== null ? filtered.findIndex(g => g.id === lightbox) : -1;
  const currentItem = currentIdx >= 0 ? filtered[currentIdx] : null;

  const goNext = useCallback(() => {
    if (currentIdx < filtered.length - 1) setLightbox(filtered[currentIdx + 1].id);
  }, [currentIdx, filtered]);

  const goPrev = useCallback(() => {
    if (currentIdx > 0) setLightbox(filtered[currentIdx - 1].id);
  }, [currentIdx, filtered]);

  const toggleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, goNext, goPrev]);

  const catCounts = FILTERS.slice(1).reduce((acc, f) => {
    acc[f] = GALLERY.filter(g => g.cat === f).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="bg-[#0a0a0f] min-h-screen pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden min-h-[400px] flex flex-col justify-end">
        {/* Mosaic background */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-0.5">
          {[GALLERY[0], GALLERY[2], GALLERY[8], GALLERY[5], GALLERY[12], GALLERY[3]].map((img, i) => (
            <img key={i} src={img.thumb} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/70 via-[#0a0a0f]/50 to-[#0a0a0f]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-[#0a0a0f]/50" />

        <div className="relative z-10 container mx-auto px-6 pb-16 pt-28">
          <div className="flex items-center gap-2 text-xs text-white/30 font-medium mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Gallery</span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/40 text-primary text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full">
              <Camera className="w-3 h-3" /> Visual Showcase
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-5 leading-[1.02]">
            Our Premium<br /><span className="text-primary italic">Gallery</span>
          </h1>
          <p className="text-white/50 text-base md:text-lg max-w-xl leading-relaxed">
            Breathtaking shots of our entire fleet. {GALLERY.length} cars, every angle — crafted for those with refined taste.
          </p>

          {/* Category pills in hero */}
          <div className="flex flex-wrap gap-2 mt-8">
            {FILTERS.slice(1).map(f => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className="flex items-center gap-1.5 bg-white/10 hover:bg-primary/80 border border-white/10 hover:border-primary text-white/70 hover:text-white text-xs font-medium px-3.5 py-1.5 rounded-full transition-all">
                <span className={`w-2 h-2 rounded-full ${CAT_COLORS[f] || "bg-white"}`} />
                {f} <span className="text-white/40">({catCounts[f]})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── FILTER + VIEW TOGGLE ─────────────────────────────────────── */}
      <div className="sticky top-[64px] z-30 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 flex items-center justify-between gap-4 py-3.5">
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  activeFilter === f
                    ? "bg-primary text-white shadow-lg shadow-primary/40"
                    : "bg-white/8 text-white/60 hover:bg-white/15 hover:text-white border border-white/10"
                }`}
              >
                {f} {f !== "All" && <span className="opacity-60 ml-0.5">({catCounts[f] ?? GALLERY.length})</span>}
              </button>
            ))}
          </div>
          {/* View mode */}
          <div className="flex items-center bg-white/10 rounded-xl p-1 shrink-0">
            <button onClick={() => setViewMode("masonry")} className={`p-2 rounded-lg transition-colors ${viewMode === "masonry" ? "bg-primary text-white" : "text-white/50 hover:text-white"}`}>
              <Layers className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode("grid")} className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-primary text-white" : "text-white/50 hover:text-white"}`}>
              <Grid3x3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── GALLERY GRID ─────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-8">
        {viewMode === "masonry" ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-3">
            {filtered.map((item) => (
              <div key={item.id}
                className="break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer bg-white/5 hover:ring-2 hover:ring-primary/50 transition-all duration-300"
                onClick={() => setLightbox(item.id)}
              >
                <img src={item.thumb} alt={item.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer" loading="lazy" />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => toggleLike(item.id, e)}
                    className={`w-8 h-8 rounded-full backdrop-blur-sm flex items-center justify-center transition-all shadow-lg ${liked.has(item.id) ? "bg-red-500 text-white scale-110" : "bg-black/50 text-white hover:bg-red-500"}`}>
                    <Heart className={`w-4 h-4 ${liked.has(item.id) ? "fill-white" : ""}`} />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center hover:bg-primary transition-colors shadow-lg">
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>
                {/* Category badge */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className={`${CAT_COLORS[item.cat] || "bg-primary"} text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full`}>
                    {item.cat}
                  </span>
                </div>
                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white font-serif font-bold text-sm leading-tight">{item.title}</p>
                  <p className="text-white/55 text-xs mt-0.5">{item.brand}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((item) => (
              <div key={item.id}
                className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-square bg-white/5 hover:ring-2 hover:ring-primary/50 transition-all duration-300"
                onClick={() => setLightbox(item.id)}
              >
                <img src={item.thumb} alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => toggleLike(item.id, e)}
                    className={`w-7 h-7 rounded-full backdrop-blur-sm flex items-center justify-center transition-all ${liked.has(item.id) ? "bg-red-500 text-white" : "bg-black/50 text-white hover:bg-red-500"}`}>
                    <Heart className={`w-3.5 h-3.5 ${liked.has(item.id) ? "fill-white" : ""}`} />
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <p className="text-white font-semibold text-xs leading-tight truncate">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <Camera className="w-14 h-14 text-white/20 mx-auto mb-4" />
            <p className="text-white/40 text-lg font-serif">No photos in this category yet.</p>
          </div>
        )}
      </section>

      {/* ── LIKED COUNT ──────────────────────────────────────────────── */}
      {liked.size > 0 && (
        <div className="container mx-auto px-4 mt-8">
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 fill-white text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">You liked {liked.size} photo{liked.size > 1 ? "s" : ""}</p>
                <p className="text-white/50 text-xs">These cars are available to rent right now</p>
              </div>
            </div>
            <Link href="/cars" className="bg-primary text-white font-bold px-5 py-2.5 rounded-xl text-xs hover:bg-accent transition-colors">
              Book Now
            </Link>
          </div>
        </div>
      )}

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl px-8 py-12 text-center backdrop-blur-sm">
          <span className="inline-block bg-primary/20 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">Drive Them All</span>
          <h3 className="font-serif text-3xl font-bold text-white mb-3">See These Cars in Real Life</h3>
          <p className="text-white/45 text-sm mb-8 max-w-md mx-auto leading-relaxed">Every car in our gallery is available to rent today. Browse the fleet and find your perfect ride.</p>
          <Link href="/cars" className="inline-flex items-center gap-2 bg-primary text-white font-bold px-10 py-4 rounded-2xl text-sm hover:bg-accent transition-all hover:scale-105 shadow-xl shadow-primary/30">
            Browse Fleet <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── LIGHTBOX ─────────────────────────────────────────────────── */}
      {lightbox !== null && currentItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" onClick={() => setLightbox(null)}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/97 backdrop-blur-md" />

          {/* Close */}
          <button className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10 border border-white/15" onClick={() => setLightbox(null)}>
            <X className="w-5 h-5" />
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm border border-white/15 text-white/70 text-xs font-bold px-4 py-2 rounded-full z-10">
            {currentIdx + 1} / {filtered.length}
          </div>

          {/* Prev */}
          {currentIdx > 0 && (
            <button onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 md:left-8 w-12 h-12 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center text-white transition-all z-10 border border-white/15 hover:border-primary hover:scale-110">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          {/* Next */}
          {currentIdx < filtered.length - 1 && (
            <button onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 md:right-8 w-12 h-12 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center text-white transition-all z-10 border border-white/15 hover:border-primary hover:scale-110">
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {/* Image */}
          <div className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center px-16" onClick={e => e.stopPropagation()}>
            <img src={currentItem.src} alt={currentItem.title}
              className="max-w-full max-h-[72vh] object-contain rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer" />

            {/* Info bar */}
            <div className="mt-6 w-full max-w-2xl bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-white font-serif font-bold text-lg">{currentItem.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-white/50 text-sm">{currentItem.brand}</span>
                  <span className="text-white/20">·</span>
                  <span className={`${CAT_COLORS[currentItem.cat]} text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full`}>{currentItem.cat}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleLike(currentItem.id, { stopPropagation: () => {} } as any)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${liked.has(currentItem.id) ? "bg-red-500 text-white scale-110" : "bg-white/10 text-white hover:bg-red-500"}`}
                >
                  <Heart className={`w-4 h-4 ${liked.has(currentItem.id) ? "fill-white" : ""}`} />
                </button>
                <Link href="/cars" onClick={() => setLightbox(null)}
                  className="bg-primary text-white font-bold px-5 py-2.5 rounded-xl text-xs hover:bg-accent transition-colors">
                  Book This Car
                </Link>
              </div>
            </div>

            {/* Keyboard hint */}
            <p className="text-white/20 text-xs mt-3">← → arrow keys to navigate · ESC to close</p>
          </div>
        </div>
      )}
    </div>
  );
}
