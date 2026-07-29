import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Search, Heart, ShoppingCart, Star, ChevronLeft, ChevronRight,
  Users, Zap, Fuel, SlidersHorizontal, LayoutGrid, AlignJustify,
  RotateCcw, X, Filter
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useListCars, useListFeaturedCars } from "@workspace/api-client-react";

const BADGE_STYLE: Record<string, string> = {
  "Popular":    "bg-[#C8A96A] text-[#0f0f10]",
  "Best Seller":"bg-green-500 text-white",
  "New Arrival":"bg-blue-500 text-white",
  "Premium":    "bg-purple-500 text-white",
};

const CAR_TYPES     = ["Hatchback","Sedan","SUV","Luxury","Convertible","MUV","Sports","Electric","Off Road"];
const FUEL_TYPES    = ["Petrol","Diesel","Electric"];
const TRANS_TYPES   = ["Manual","Automatic"];

/* ─── Skeleton ─────────────────────────────────────────────────────────────── */
function Skeleton() {
  return (
    <div className="bg-white rounded-2xl border border-border overflow-hidden animate-pulse">
      <div className="h-48 bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-muted rounded w-1/3" />
        <div className="h-4 bg-muted rounded w-2/3" />
        <div className="flex gap-2">
          <div className="h-6 w-16 bg-muted rounded-lg" />
          <div className="h-6 w-16 bg-muted rounded-lg" />
          <div className="h-6 w-16 bg-muted rounded-lg" />
        </div>
        <div className="flex justify-between pt-2 border-t border-border">
          <div className="h-5 w-24 bg-muted rounded" />
          <div className="h-8 w-24 bg-muted rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function CarsList() {
  const { addToCart, items: cartItems } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [search,       setSearch]       = useState("");
  const [debouncedQ,   setDebouncedQ]   = useState("");
  const [maxPrice,     setMaxPrice]     = useState(25000);
  const [selTypes,     setSelTypes]     = useState<string[]>([]);
  const [selFuels,     setSelFuels]     = useState<string[]>([]);
  const [selTrans,     setSelTrans]     = useState<string[]>([]);
  const [grid,         setGrid]         = useState(true);
  const [page,         setPage]         = useState(1);
  const [drawerOpen,   setDrawerOpen]   = useState(false);

  /* debounce search */
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const params = {
    ...(debouncedQ ? { search: debouncedQ }          : {}),
    ...(selTypes[0]  ? { category: selTypes[0] }    : {}),
    ...(selFuels[0]  ? { fuel: selFuels[0] }        : {}),
    ...(selTrans[0]  ? { transmission: selTrans[0] }: {}),
    maxPrice,
    page,
    limit: 8,
  };

  const { data, isLoading } = useListCars(params);
  const cars      = data?.cars  ?? [];
  const total     = data?.total ?? 0;
  const totalPages = Math.ceil(total / 8) || 1;

  const toggle = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];

  const reset = () => {
    setSearch(""); setMaxPrice(25000);
    setSelTypes([]); setSelFuels([]); setSelTrans([]); setPage(1);
  };

  const FilterPanel = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-semibold text-sm">
          <SlidersHorizontal className="w-4 h-4 text-primary" /> Filter Cars
        </span>
        <button onClick={reset} className="flex items-center gap-1 text-xs text-primary font-medium hover:underline">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Search */}
      <div>
        <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Search Car</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by car name, brand..."
            className="w-full pl-8 pr-3 py-2.5 text-xs border border-border rounded-xl bg-muted/30 focus:outline-none focus:ring-1 focus:ring-primary" />
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Price Range</label>
        <input type="range" min={500} max={25000} value={maxPrice}
          onChange={e => { setMaxPrice(+e.target.value); setPage(1); }}
          className="w-full accent-primary" />
        <div className="flex justify-between mt-1 text-xs text-muted-foreground">
          <span>₹500</span><span>₹{maxPrice.toLocaleString()}+</span>
        </div>
      </div>

      {/* Car Type */}
      <div>
        <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Car Type</label>
        <div className="space-y-1.5">
          {CAR_TYPES.map(t => (
            <label key={t} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={selTypes.includes(t)} onChange={() => { setSelTypes(p => toggle(p,t)); setPage(1); }}
                className="w-3.5 h-3.5 accent-primary rounded" />
              <span className="text-sm text-foreground flex-1">{t}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div>
        <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Fuel Type</label>
        <div className="space-y-1.5">
          {FUEL_TYPES.map(f => (
            <label key={f} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={selFuels.includes(f)} onChange={() => { setSelFuels(p => toggle(p,f)); setPage(1); }}
                className="w-3.5 h-3.5 accent-primary rounded" />
              <span className="text-sm text-foreground">{f}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div>
        <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Transmission</label>
        <div className="space-y-1.5">
          {TRANS_TYPES.map(t => (
            <label key={t} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={selTrans.includes(t)} onChange={() => { setSelTrans(p => toggle(p,t)); setPage(1); }}
                className="w-3.5 h-3.5 accent-primary rounded" />
              <span className="text-sm text-foreground">{t}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <div className="relative h-44 sm:h-56 md:h-64 overflow-hidden flex items-end">
        <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&h=500&fit=crop&q=80"
          alt="" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="relative z-10 container mx-auto px-4 pb-6 sm:pb-8">
          <p className="text-white/50 text-xs mb-1 flex items-center gap-1.5">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>&rsaquo;</span>
            <span className="text-primary">Cars</span>
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">All Cars</h1>
          <p className="text-white/60 text-sm mt-1 hidden sm:block">Explore our wide range of premium cars for your next journey</p>
        </div>
      </div>

      {/* Mobile Filter Button */}
      <div className="lg:hidden container mx-auto px-4 pt-4">
        <button onClick={() => setDrawerOpen(true)}
          className="flex items-center gap-2 border border-border bg-white rounded-xl px-4 py-2.5 text-sm font-medium shadow-sm w-full justify-center">
          <Filter className="w-4 h-4 text-primary" /> Filter & Sort
          {(selTypes.length + selFuels.length + selTrans.length) > 0 && (
            <span className="ml-1 bg-primary text-primary-foreground text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold">
              {selTypes.length + selFuels.length + selTrans.length}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[300px] bg-white overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-base">Filters</span>
              <button onClick={() => setDrawerOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted">
                <X className="w-4 h-4" />
              </button>
            </div>
            <FilterPanel />
            <button onClick={() => setDrawerOpen(false)}
              className="mt-6 w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold text-sm">
              Show {total} Results
            </button>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6 lg:py-8 flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-[240px] shrink-0">
          <div className="bg-white rounded-2xl border border-border p-5 sticky top-20">
            <FilterPanel />
          </div>
        </aside>

        {/* Main Grid */}
        <main className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <p className="text-sm text-muted-foreground font-medium">
              <span className="font-bold text-foreground">{total}</span> Cars Found
            </p>
            <div className="flex items-center gap-2">
              <select className="border border-border rounded-xl px-2 sm:px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                defaultValue="Popularity">
                {["Popularity","Price: Low to High","Price: High to Low","Rating"].map(s => (
                  <option key={s}>Sort: {s}</option>
                ))}
              </select>
              <div className="flex items-center border border-border rounded-xl overflow-hidden bg-white">
                <button onClick={() => setGrid(true)}
                  className={`p-2 sm:p-2.5 transition-colors ${grid ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                  <LayoutGrid className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
                <button onClick={() => setGrid(false)}
                  className={`p-2 sm:p-2.5 transition-colors ${!grid ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                  <AlignJustify className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Cars */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
              {[...Array(6)].map((_,i) => <Skeleton key={i} />)}
            </div>
          ) : cars.length === 0 ? (
            <div className="bg-white rounded-2xl border border-border p-16 text-center">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="font-semibold text-lg mb-2">No cars found</p>
              <p className="text-muted-foreground text-sm mb-4">Try adjusting your filters</p>
              <button onClick={reset} className="bg-primary text-primary-foreground px-5 py-2 rounded-xl text-sm font-semibold">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className={grid
              ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5"
              : "flex flex-col gap-4"}>
              {cars.map((car: any) => {
                const inCart  = cartItems.some(i => i.id === car.id);
                const wished  = wishlist.includes(car.id);
                const badge   = car.isPopular ? "Popular" : "";
                const img     = car.images?.[0] || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop";
                return (
                  <div key={car.id}
                    className={`bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all group ${!grid ? "flex" : ""}`}>
                    <div className={`relative overflow-hidden bg-muted ${grid ? "h-44 sm:h-48" : "w-36 sm:w-48 shrink-0"}`}>
                      {badge && (
                        <span className={`absolute top-2 left-2 z-10 text-[10px] font-bold px-2 py-0.5 rounded-full ${BADGE_STYLE[badge] || "bg-gray-500 text-white"}`}>
                          {badge}
                        </span>
                      )}
                      <button onClick={() => toggleWishlist({ id: car.id, name: car.name, brand: car.brand, price: car.pricePerDay, img, seats: car.seats, trans: car.transmission, fuel: car.fuelType, rating: car.rating ?? 4.5, reviews: car.reviewCount ?? 0, category: car.category })}
                        className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow hover:scale-110 transition-transform">
                        <Heart className={`w-3.5 h-3.5 ${isWishlisted(car.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                      </button>
                      <img src={img} alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer" />
                    </div>

                    <div className="p-3 sm:p-4 flex flex-col flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1 gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] text-muted-foreground truncate">{car.brand}</p>
                          <h3 className="font-semibold text-sm leading-tight truncate">{car.name}</h3>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-bold">{car.rating?.toFixed(1) ?? "4.5"}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 sm:gap-2 my-2">
                        {[
                          { Icon: Users, text: `${car.seats} Seats` },
                          { Icon: Zap,   text: car.transmission },
                          { Icon: Fuel,  text: car.fuelType },
                        ].map(({Icon,text}) => (
                          <span key={text} className="bg-muted text-muted-foreground px-1.5 sm:px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] flex items-center gap-0.5 sm:gap-1">
                            <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {text}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-border mt-auto gap-1">
                        <div>
                          <span className="font-mono font-bold text-sm sm:text-base">₹{(car.pricePerDay ?? 0).toLocaleString()}</span>
                          <span className="text-[10px] text-muted-foreground">/day</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => addToCart({ id: car.id, name: car.name, brand: car.brand, type: car.category, fuel: car.fuelType, trans: car.transmission, seats: car.seats, price: car.pricePerDay, img })}
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl border flex items-center justify-center transition-colors ${inCart ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
                            <ShoppingCart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </button>
                          <Link href={`/cars/${car.id}`}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap">
                            Book Now
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {!isLoading && totalPages > 1 && (
            <div className="flex justify-center mt-8 gap-1.5 sm:gap-2 items-center flex-wrap">
              <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center border border-border bg-white text-muted-foreground hover:border-primary hover:text-primary transition-colors disabled:opacity-40">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({length: Math.min(5, totalPages)}, (_,i) => i+1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-sm font-medium transition-colors ${p===page ? "bg-primary text-primary-foreground" : "bg-white border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
                  {p}
                </button>
              ))}
              {totalPages > 5 && <span className="text-muted-foreground text-sm px-1">...</span>}
              {totalPages > 5 && (
                <button onClick={() => setPage(totalPages)}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-sm font-medium transition-colors ${page===totalPages ? "bg-primary text-primary-foreground" : "bg-white border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
                  {totalPages}
                </button>
              )}
              <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={page===totalPages}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center border border-border bg-white text-muted-foreground hover:border-primary hover:text-primary transition-colors disabled:opacity-40">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Trust Bar */}
          <div className="mt-10 pt-6 border-t border-border grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              {e:"🏆", t:"Best Price Guarantee", s:"Get the best prices always"},
              {e:"📅", t:"Flexible Booking",      s:"Modify or cancel anytime"},
              {e:"🎧", t:"24/7 Support",           s:"We are here to help you"},
              {e:"🚗", t:"Wide Range of Cars",     s:"Choose from 100+ cars"},
              {e:"⭐", t:"Trusted by 10K+",        s:"4.8/5 average rating"},
            ].map(t => (
              <div key={t.t} className="flex flex-col items-center text-center gap-1">
                <span className="text-xl sm:text-2xl">{t.e}</span>
                <p className="text-[11px] sm:text-xs font-semibold text-foreground leading-tight">{t.t}</p>
                <p className="text-[10px] text-muted-foreground hidden sm:block">{t.s}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
