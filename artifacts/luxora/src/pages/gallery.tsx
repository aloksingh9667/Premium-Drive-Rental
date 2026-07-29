import { useState } from "react";
import { ChevronRight, X, ZoomIn, Download, Heart, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const FILTERS = ["All", "SUV", "Luxury", "Sports", "Sedan", "Electric", "Convertible"];

const GALLERY = [
  { id: 1, src: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=500&h=340&fit=crop&q=80", title: "Porsche 911 Carrera S", brand: "Porsche", cat: "Sports", span: "col-span-2 row-span-2" },
  { id: 2, src: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&h=340&fit=crop&q=80", title: "Mercedes C-Class", brand: "Mercedes", cat: "Luxury", span: "" },
  { id: 3, src: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=500&h=340&fit=crop&q=80", title: "BMW X5", brand: "BMW", cat: "SUV", span: "" },
  { id: 4, src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=340&fit=crop&q=80", title: "Aston Martin Vantage", brand: "Aston Martin", cat: "Convertible", span: "" },
  { id: 5, src: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500&h=340&fit=crop&q=80", title: "Audi A6", brand: "Audi", cat: "Sedan", span: "" },
  { id: 6, src: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500&h=340&fit=crop&q=80", title: "Tesla Model 3", brand: "Tesla", cat: "Electric", span: "" },
  { id: 7, src: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&h=340&fit=crop&q=80", title: "Toyota Fortuner", brand: "Toyota", cat: "SUV", span: "col-span-2" },
  { id: 8, src: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500&h=340&fit=crop&q=80", title: "Range Rover Sport", brand: "Land Rover", cat: "SUV", span: "" },
  { id: 9, src: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=500&h=340&fit=crop&q=80", title: "Lamborghini Urus", brand: "Lamborghini", cat: "Sports", span: "" },
  { id: 10, src: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&h=340&fit=crop&q=80", title: "Honda City", brand: "Honda", cat: "Sedan", span: "" },
  { id: 11, src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=500&h=340&fit=crop&q=80", title: "Chevrolet Camaro", brand: "Chevrolet", cat: "Convertible", span: "" },
  { id: 12, src: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=500&h=340&fit=crop&q=80", title: "Hyundai Creta", brand: "Hyundai", cat: "SUV", span: "" },
  { id: 13, src: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&h=340&fit=crop&q=80", title: "Ferrari 488 Spider", brand: "Ferrari", cat: "Convertible", span: "col-span-2 row-span-2" },
  { id: 14, src: "https://images.unsplash.com/photo-1591293836027-8d2bb35d3e14?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1591293836027-8d2bb35d3e14?w=500&h=340&fit=crop&q=80", title: "Mercedes S-Class", brand: "Mercedes", cat: "Luxury", span: "" },
  { id: 15, src: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=900&h=600&fit=crop&q=90", thumb: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=500&h=340&fit=crop&q=80", title: "BMW 5 Series", brand: "BMW", cat: "Sedan", span: "" },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [liked, setLiked] = useState<Set<number>>(new Set());

  const filtered = activeFilter === "All" ? GALLERY : GALLERY.filter(g => g.cat === activeFilter);

  const currentLightboxIdx = lightbox !== null ? filtered.findIndex(g => g.id === lightbox) : -1;
  const currentItem = currentLightboxIdx >= 0 ? filtered[currentLightboxIdx] : null;

  const goNext = () => {
    if (currentLightboxIdx < filtered.length - 1) setLightbox(filtered[currentLightboxIdx + 1].id);
  };
  const goPrev = () => {
    if (currentLightboxIdx > 0) setLightbox(filtered[currentLightboxIdx - 1].id);
  };

  const toggleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="bg-[#0f0f10] min-h-screen pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden min-h-[360px] flex flex-col justify-end">
        {/* Mosaic background */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-0.5 opacity-30">
          {[GALLERY[0], GALLERY[2], GALLERY[8], GALLERY[5], GALLERY[12], GALLERY[3]].map((img, i) => (
            <img key={i} src={img.thumb} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f10]/60 via-[#0f0f10]/60 to-[#0f0f10]" />

        <div className="relative z-10 container mx-auto px-6 pb-14 pt-24">
          <div className="flex items-center gap-2 text-xs text-white/30 font-medium mb-5">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Gallery</span>
          </div>
          <span className="inline-block bg-primary/20 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-5">Visual Showcase</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4 leading-[1.05]">
            Our Premium<br /><span className="text-primary italic">Gallery</span>
          </h1>
          <p className="text-white/50 text-base max-w-lg">Explore breathtaking shots of our fleet. Every car, every angle — crafted for those with refined taste.</p>
        </div>
      </div>

      {/* ── FILTER TABS ──────────────────────────────────────────────── */}
      <div className="sticky top-[64px] z-30 bg-[#0f0f10]/90 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-none">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  activeFilter === f
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── MASONRY GRID ─────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer bg-white/5 hover:ring-2 hover:ring-primary/60 transition-all duration-300"
              onClick={() => setLightbox(item.id)}
            >
              <img
                src={item.thumb}
                alt={item.title}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Actions */}
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => toggleLike(item.id, e)}
                  className={`w-8 h-8 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors ${liked.has(item.id) ? "bg-red-500 text-white" : "bg-black/40 text-white hover:bg-red-500"}`}
                >
                  <Heart className={`w-4 h-4 ${liked.has(item.id) ? "fill-white" : ""}`} />
                </button>
                <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-primary transition-colors">
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white font-serif font-bold text-sm leading-tight">{item.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-white/60 text-xs">{item.brand}</span>
                  <span className="bg-primary/80 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">{item.cat}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/40 text-lg">No photos in this category yet.</p>
          </div>
        )}
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 mt-16">
        <div className="bg-white/5 border border-white/10 rounded-3xl px-8 py-10 text-center">
          <h3 className="font-serif text-2xl font-bold text-white mb-2">See These Cars in Real Life</h3>
          <p className="text-white/50 text-sm mb-6 max-w-md mx-auto">Every car in our gallery is available to rent today. Browse the fleet and find your perfect ride.</p>
          <Link href="/cars" className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-2xl text-sm hover:bg-accent transition-colors">
            Browse Fleet <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── LIGHTBOX ─────────────────────────────────────────────────── */}
      {lightbox !== null && currentItem && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          {/* Close */}
          <button className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10" onClick={() => setLightbox(null)}>
            <X className="w-5 h-5" />
          </button>

          {/* Prev / Next */}
          {currentLightboxIdx > 0 && (
            <button onClick={(e) => { e.stopPropagation(); goPrev(); }} className="absolute left-4 md:left-8 w-12 h-12 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center text-white transition-colors z-10">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          {currentLightboxIdx < filtered.length - 1 && (
            <button onClick={(e) => { e.stopPropagation(); goNext(); }} className="absolute right-4 md:right-8 w-12 h-12 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center text-white transition-colors z-10">
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {/* Image */}
          <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center" onClick={e => e.stopPropagation()}>
            <img
              src={currentItem.src}
              alt={currentItem.title}
              className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="mt-5 flex items-center justify-between w-full max-w-2xl">
              <div>
                <p className="text-white font-serif font-bold text-lg">{currentItem.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-white/50 text-sm">{currentItem.brand}</span>
                  <span className="text-white/20">·</span>
                  <span className="bg-primary/80 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">{currentItem.cat}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleLike(currentItem.id, { stopPropagation: () => {} } as any)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${liked.has(currentItem.id) ? "bg-red-500 text-white" : "bg-white/10 text-white hover:bg-red-500"}`}
                >
                  <Heart className={`w-4 h-4 ${liked.has(currentItem.id) ? "fill-white" : ""}`} />
                </button>
                <a href={currentItem.src} download className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center text-white transition-colors">
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </div>
            {/* Counter */}
            <p className="text-white/30 text-xs mt-4">{currentLightboxIdx + 1} / {filtered.length}</p>
          </div>
        </div>
      )}
    </div>
  );
}
