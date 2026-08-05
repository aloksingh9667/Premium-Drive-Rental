import { useState } from "react";
import { Link, useParams } from "wouter";
import {
  Star, Heart, Share2, ChevronLeft, ChevronRight, Check, Fuel, Users, Zap,
  Shield, MapPin, Calendar, Clock, BadgeCheck, Info, ChevronDown, ArrowRight,
  Phone, MessageSquare, AlertCircle, Navigation, Wifi, Baby, Car, Headphones, ShoppingCart,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetCar, useListCars } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const FALLBACK_GALLERY = [
  "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=1200&h=700&fit=crop&q=80",
  "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&h=700&fit=crop&q=80",
  "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&h=700&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&h=700&fit=crop&q=80",
];

const ADDONS = [
  { id: "gps",       icon: Navigation,  label: "GPS Navigator",           desc: "Premium in-car navigation",       price: 299 },
  { id: "insurance", icon: Shield,       label: "Full Coverage Insurance", desc: "Zero liability protection",        price: 799 },
  { id: "driver",    icon: Car,          label: "Professional Driver",     desc: "Certified chauffeur service",      price: 1499 },
  { id: "child",     icon: Baby,         label: "Child Safety Seat",       desc: "EU-certified infant seat",         price: 199 },
  { id: "wifi",      icon: Wifi,         label: "4G WiFi Hotspot",         desc: "Unlimited data, all networks",     price: 149 },
  { id: "support",   icon: Headphones,   label: "24/7 Concierge",          desc: "Dedicated road assistance",        price: 349 },
];

const STATIC_REVIEWS = [
  { name: "Rahul M.", rating: 5, date: "15 May 2024", text: "Absolutely incredible machine. Raw power, perfect steering feel. Luxora's delivery was on time and the car was spotless.", avatar: "RM" },
  { name: "Priya S.", rating: 5, date: "8 Apr 2024",  text: "Drove from Pune to Goa. 600km of sheer joy. The car handled mountain roads effortlessly. Will definitely book again.", avatar: "PS" },
  { name: "Arjun K.", rating: 4, date: "22 Mar 2024", text: "Premium experience from start to finish. Minor delay on documentation, but the car itself is a 10/10.", avatar: "AK" },
];

export default function CarDetails() {
  const { id: rawId } = useParams();
  const carId = parseInt(rawId || "1");
  const { data: carData, isLoading: carLoading } = useGetCar(carId);
  const { data: allCarsData } = useListCars({ limit: 6 } as any);
  const { addToCart, items: cartItems } = useCart();

  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["insurance"]);
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(carId);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [days, setDays] = useState(3);

  // ── Real data from DB ──────────────────────────────────────────────────────
  const BASE_PRICE      = Number(carData?.pricePerDay ?? 19999);
  const SECURITY_DEPOSIT = Number((carData as any)?.securityDeposit ?? 10000);
  const carImages        = (carData?.images?.length ? carData.images : FALLBACK_GALLERY) as string[];
  const imgCount         = carImages.length;
  const carName          = carData?.name ?? "Luxury Car";
  const carBrand         = carData?.brand ?? "Premium";
  const carCategory      = carData?.category ?? "Luxury";
  const carRating        = Number(carData?.rating ?? 4.8);
  const carReviews       = carData?.reviewCount ?? 0;
  const isInCart         = cartItems.some(i => i.id === carId);
  const carDescription   = carData?.description ?? "Experience the pinnacle of automotive engineering. This premium vehicle combines breathtaking performance with everyday usability, delivering an unmatched driving experience across India's finest roads.";

  // ── Dynamic specs from DB ──────────────────────────────────────────────────
  const cd = carData as any;
  const SPECS = [
    cd?.engine       && { label: "Engine",       value: cd.engine },
    cd?.power        && { label: "Power",        value: cd.power },
    cd?.acceleration && { label: "0–100 km/h",   value: cd.acceleration },
    cd?.topSpeed     && { label: "Top Speed",    value: cd.topSpeed },
    cd?.transmission && { label: "Transmission", value: cd.transmission },
    cd?.driveType    && { label: "Drive Type",   value: cd.driveType },
    cd?.fuelType     && { label: "Fuel Type",    value: cd.fuelType },
    cd?.fuelTank     && { label: "Fuel Tank",    value: cd.fuelTank },
    cd?.mileageKmpl  && { label: "Mileage",      value: cd.mileageKmpl },
    cd?.seats        && { label: "Seats",        value: String(cd.seats) },
    cd?.doors        && { label: "Doors",        value: String(cd.doors) },
    cd?.color        && { label: "Color",        value: cd.color },
    cd?.year         && { label: "Year",         value: String(cd.year) },
  ].filter(Boolean) as { label: string; value: string }[];

  const FEATURES: string[] = Array.isArray(carData?.features) && carData.features.length
    ? carData.features
    : ["Air Conditioning", "Bluetooth Audio", "Power Windows", "Keyless Entry"];

  // ── Related cars (exclude current) ────────────────────────────────────────
  const relatedCars = ((allCarsData as any)?.data ?? [])
    .filter((c: any) => c.id !== carId)
    .slice(0, 3);

  const addonTotal  = ADDONS.filter(a => selectedAddons.includes(a.id)).reduce((s, a) => s + a.price, 0);
  const totalPrice  = BASE_PRICE * days + addonTotal * days;
  const toggleAddon = (id: string) =>
    setSelectedAddons(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const TABS = ["overview", "specifications", "features", "reviews", "policies"];

  return (
    <div className="bg-background min-h-screen pb-24 xl:pb-0">
      {/* Mobile Sticky Bar */}
      <div className="xl:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border shadow-2xl px-4 py-3">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div>
            <p className="text-[11px] text-muted-foreground">From</p>
            <p className="font-mono text-xl font-black text-primary">
              ₹{BASE_PRICE.toLocaleString()}<span className="text-xs font-sans text-muted-foreground font-normal">/day</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => addToCart({ id: carId, name: carName, brand: carBrand, type: carCategory, fuel: carData?.fuelType ?? "Petrol", trans: carData?.transmission ?? "Automatic", seats: carData?.seats ?? 5, price: BASE_PRICE, img: carImages[0] || "" })}
              className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm font-semibold transition-all ${isInCart ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:border-primary"}`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">{isInCart ? "In Cart" : "Add"}</span>
            </button>
            <Link href="/booking" className="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors flex items-center gap-1.5 whitespace-nowrap">
              Book Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="border-b border-border bg-white">
        <div className="container mx-auto px-4 py-3 flex items-center gap-2 text-xs text-muted-foreground font-medium">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href="/cars" className="hover:text-primary">Cars</Link>
          <span>/</span>
          <span className="text-foreground">{carName}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-8 pb-24 xl:pb-8">
        {carLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        ) : (
        <div className="flex flex-col xl:flex-row gap-10">
          {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
          <div className="flex-1 min-w-0 space-y-8">
            {/* Title Row */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{carBrand}</span>
                  <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">{carCategory}</span>
                  {carData?.isAvailable !== false
                    ? <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Available</span>
                    : <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Unavailable</span>
                  }
                  {cd?.badge && <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">{cd.badge}</span>}
                </div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">{carName}</h1>
                <div className="flex items-center gap-4 text-sm flex-wrap">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className={`w-4 h-4 ${i <= Math.round(carRating) ? "fill-primary text-primary" : "text-muted"}`} />
                    ))}
                    <span className="font-bold text-foreground ml-1">{carRating.toFixed(1)}</span>
                    <span className="text-muted-foreground">({carReviews} reviews)</span>
                  </div>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {cd?.location ?? "Mumbai, Delhi, Bangalore"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => inWishlist ? removeFromWishlist(carId) : addToWishlist({ id: carId, name: carName, brand: carBrand, category: carCategory, fuel: carData?.fuelType ?? "Petrol", trans: carData?.transmission ?? "Automatic", seats: carData?.seats ?? 5, price: BASE_PRICE, img: carImages[0] || "", rating: carRating, reviews: carReviews })}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${inWishlist ? "bg-destructive/10 border-destructive text-destructive" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
                >
                  <Heart className={`w-4.5 h-4.5 ${inWishlist ? "fill-destructive" : ""}`} />
                </button>
                <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all">
                  <Share2 className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Gallery */}
            <div className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 md:h-[460px] bg-muted group">
                <img
                  src={carImages[activeImg]}
                  alt={carName}
                  className="w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                {imgCount > 1 && <>
                  <button
                    onClick={() => setActiveImg(p => (p - 1 + imgCount) % imgCount)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImg(p => (p + 1) % imgCount)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {carImages.map((_, i) => (
                      <button key={i} onClick={() => setActiveImg(i)}
                        className={`h-2 rounded-full transition-all ${i === activeImg ? "bg-white w-6" : "bg-white/50 w-2"}`} />
                    ))}
                  </div>
                </>}
              </div>
              {imgCount > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {carImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${i === activeImg ? "border-primary shadow-md" : "border-transparent opacity-60 hover:opacity-100"}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
              {/* Video link if present */}
              {cd?.videoUrl && (
                <a href={cd.videoUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-black/5 rounded-xl border border-border hover:border-primary transition-colors group">
                  <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Watch Video</p>
                    <p className="text-xs text-muted-foreground">See this car in action</p>
                  </div>
                </a>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Fuel,  label: "Fuel",         value: carData?.fuelType ?? "Petrol" },
                { icon: Zap,   label: "Power",         value: cd?.power ?? "N/A" },
                { icon: Users, label: "Seats",         value: carData?.seats ? `${carData.seats} Seats` : "N/A" },
                { icon: Car,   label: "Transmission",  value: carData?.transmission ?? "Automatic" },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="bg-white rounded-2xl border border-border p-4 flex items-center gap-3 shadow-sm">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                      <p className="font-semibold text-sm text-foreground">{s.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
              <div className="flex border-b border-border overflow-x-auto">
                {TABS.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-6 py-4 text-sm font-semibold capitalize whitespace-nowrap transition-colors border-b-2 ${activeTab === tab ? "text-primary border-primary bg-primary/5" : "text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/30"}`}>
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {/* ── Overview ── */}
                {activeTab === "overview" && (
                  <div className="space-y-5">
                    <p className="text-muted-foreground leading-relaxed text-base">{carDescription}</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                      {[
                        { icon: BadgeCheck, label: "Insurance Included", sub: "Basic coverage free" },
                        { icon: MapPin,     label: "Free Delivery",      sub: "Within 15 km radius" },
                        { icon: Clock,      label: "24/7 Roadside Help", sub: "Always available" },
                        { icon: Shield,     label: "Sanitized & Verified", sub: "Pre-delivery check" },
                        { icon: Star,       label: "Premium Service",    sub: "4.9★ rated fleet" },
                        { icon: Phone,      label: "Dedicated Support",  sub: "Concierge line" },
                      ].map((item, i) => {
                        const Icon = item.icon;
                        return (
                          <div key={i} className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl">
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                              <Icon className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-foreground">{item.label}</p>
                              <p className="text-xs text-muted-foreground">{item.sub}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ── Specifications ── */}
                {activeTab === "specifications" && (
                  SPECS.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                      {SPECS.map((spec, i) => (
                        <div key={i} className={`flex justify-between items-center py-3.5 ${i < SPECS.length - 1 ? "border-b border-border" : ""}`}>
                          <span className="text-muted-foreground text-sm">{spec.label}</span>
                          <span className="font-semibold text-sm text-foreground">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <Info className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      <p className="text-sm">Specifications not yet added for this vehicle.</p>
                    </div>
                  )
                )}

                {/* ── Features ── */}
                {activeTab === "features" && (
                  FEATURES.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {FEATURES.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2.5 p-3 bg-muted/30 rounded-xl">
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-sm font-medium text-foreground">{feat}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center py-12 text-muted-foreground text-sm">No features listed yet.</p>
                  )
                )}

                {/* ── Reviews ── */}
                {activeTab === "reviews" && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-6 p-5 bg-muted/30 rounded-2xl">
                      <div className="text-center">
                        <p className="font-mono text-5xl font-black text-foreground">{carRating.toFixed(1)}</p>
                        <div className="flex gap-0.5 justify-center mt-1">
                          {[1,2,3,4,5].map(i => <Star key={i} className={`w-4 h-4 ${i <= Math.round(carRating) ? "fill-primary text-primary" : "text-muted"}`} />)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{carReviews} reviews</p>
                      </div>
                      <div className="flex-1 space-y-2">
                        {[5,4,3,2,1].map(n => (
                          <div key={n} className="flex items-center gap-2 text-xs">
                            <span className="w-4 text-right text-muted-foreground">{n}</span>
                            <Star className="w-3 h-3 fill-primary text-primary" />
                            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-primary rounded-full" style={{ width: n === 5 ? "75%" : n === 4 ? "15%" : n === 3 ? "6%" : "3%" }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {STATIC_REVIEWS.map((r, i) => (
                      <div key={i} className="border-b border-border last:border-0 pb-6 last:pb-0">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                            <span className="text-primary font-bold text-xs">{r.avatar}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-semibold text-sm text-foreground">{r.name}</p>
                              <p className="text-xs text-muted-foreground">{r.date}</p>
                            </div>
                            <div className="flex gap-0.5 mb-2">
                              {Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />)}
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* ── Policies ── */}
                {activeTab === "policies" && (
                  <div className="space-y-5">
                    {[
                      { icon: AlertCircle, title: "Minimum Age",       text: "Driver must be at least 21 years old with a valid driving license held for minimum 1 year." },
                      { icon: Shield,      title: "Security Deposit",  text: `A refundable security deposit of ₹${SECURITY_DEPOSIT.toLocaleString()} is required at vehicle pickup. Returned within 5 business days post-return.` },
                      { icon: Fuel,        title: "Fuel Policy",       text: "Vehicle provided with a full tank. Return with a full tank to avoid a refueling charge of ₹150/litre." },
                      { icon: Clock,       title: "Cancellation",      text: "Free cancellation up to 24 hours before pickup. 50% refund within 24 hours. No refund for no-shows." },
                      { icon: MapPin,      title: "Geographical Limits", text: "Vehicle may be driven anywhere within India. International travel is not permitted." },
                      { icon: Info,        title: "Traffic Violations", text: "All traffic fines and violations during the rental period are the responsibility of the renter." },
                    ].map((p, i) => {
                      const Icon = p.icon;
                      return (
                        <div key={i} className="flex gap-4 p-4 bg-muted/30 rounded-xl border border-border">
                          <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4.5 h-4.5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-foreground mb-1">{p.title}</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Add-ons */}
            <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <h3 className="font-serif text-xl font-bold text-foreground mb-1">Enhance Your Drive</h3>
              <p className="text-muted-foreground text-sm mb-5">Optional add-ons to make your experience perfect</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ADDONS.map(addon => {
                  const Icon = addon.icon;
                  const selected = selectedAddons.includes(addon.id);
                  return (
                    <button key={addon.id} onClick={() => toggleAddon(addon.id)}
                      className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${selected ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-primary/50"}`}>
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-sm text-foreground">{addon.label}</p>
                          {selected && <Check className="w-4 h-4 text-primary shrink-0 ml-1" />}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{addon.desc}</p>
                        <p className="text-primary font-bold text-xs mt-1.5">+₹{addon.price}/day</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Related Cars (real from DB) */}
            {relatedCars.length > 0 && (
              <div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-5">You Might Also Like</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {relatedCars.map((car: any) => (
                    <Link key={car.id} href={`/cars/${car.id}`}
                      className="group bg-white rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all block overflow-hidden">
                      <div className="h-40 overflow-hidden bg-muted">
                        {car.images?.[0] ? (
                          <img src={car.images[0]} alt={car.name} referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Car className="w-8 h-8 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-0.5">{car.brand}</p>
                        <h4 className="font-serif font-bold text-sm text-foreground mb-2">{car.name}</h4>
                        <div className="flex items-center justify-between">
                          <p className="font-mono font-bold text-primary text-base">
                            ₹{Number(car.pricePerDay).toLocaleString()}
                            <span className="text-xs font-sans text-muted-foreground font-normal">/day</span>
                          </p>
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                            <span className="text-xs font-semibold">{Number(car.rating).toFixed(1)}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT — Sticky Booking Card ─────────────────────────────── */}
          <div className="w-full xl:w-[360px] shrink-0">
            <div className="bg-white rounded-3xl border border-border shadow-xl sticky top-24 overflow-hidden">
              {/* Price Header */}
              <div className="bg-secondary p-6">
                <p className="text-white/60 text-sm mb-1">Starting from</p>
                <div className="flex items-end gap-2">
                  <p className="font-mono text-4xl font-black text-primary">₹{BASE_PRICE.toLocaleString()}</p>
                  <p className="text-white/60 text-sm mb-1.5">/day</p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  {[1,2,3,4,5].map(i => <Star key={i} className={`w-3.5 h-3.5 ${i <= Math.round(carRating) ? "fill-primary text-primary" : "text-white/20"}`} />)}
                  <span className="text-white/60 text-xs">{carRating.toFixed(1)} · {carReviews} reviews</span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Pickup", key: "pickup", val: pickupDate, set: setPickupDate },
                    { label: "Return", key: "return", val: returnDate, set: setReturnDate },
                  ].map(({ label, key, val, set }) => (
                    <div key={key}>
                      <label className="text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-primary" /> {label}
                      </label>
                      <input type="date" value={val} onChange={e => set(e.target.value)}
                        className="w-full border border-border rounded-xl p-2.5 text-xs focus:border-primary outline-none transition-colors" />
                    </div>
                  ))}
                </div>

                {/* Duration */}
                <div>
                  <label className="text-xs font-semibold text-foreground mb-2 block">Rental Duration</label>
                  <div className="flex gap-2">
                    {[1, 3, 7, 14].map(d => (
                      <button key={d} onClick={() => setDays(d)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${days === d ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary"}`}>
                        {d}d
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> Pickup Location
                  </label>
                  <select className="w-full border border-border rounded-xl p-2.5 text-xs focus:border-primary outline-none transition-colors bg-white">
                    <option>Mumbai – Bandra</option>
                    <option>Delhi – Connaught Place</option>
                    <option>Bangalore – Indiranagar</option>
                  </select>
                </div>

                {/* Price Breakdown */}
                <div className="bg-muted/40 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">₹{BASE_PRICE.toLocaleString()} × {days} days</span>
                    <span className="font-medium">₹{(BASE_PRICE * days).toLocaleString()}</span>
                  </div>
                  {addonTotal > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Add-ons × {days} days</span>
                      <span className="font-medium">₹{(addonTotal * days).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-muted-foreground/70">
                    <span>Security deposit (refundable)</span>
                    <span>₹{SECURITY_DEPOSIT.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between font-bold">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary font-mono text-base">₹{totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                <Button asChild className="w-full bg-primary hover:bg-accent text-primary-foreground h-13 rounded-2xl font-bold text-base shadow-lg">
                  <Link href="/booking">Book Now <ArrowRight className="w-4 h-4 ml-2" /></Link>
                </Button>

                <Button variant="outline"
                  onClick={() => addToCart({ id: carId, name: carName, brand: carBrand, type: carCategory, fuel: carData?.fuelType ?? "Petrol", trans: carData?.transmission ?? "Automatic", seats: carData?.seats ?? 5, price: BASE_PRICE, img: carImages[0] || "" })}
                  className={`w-full rounded-2xl h-11 text-sm font-medium transition-all ${isInCart ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary"}`}>
                  <ShoppingCart className="w-4 h-4 mr-2" /> {isInCart ? "Added to Cart" : "Add to Cart"}
                </Button>

                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-xs text-green-800">
                  <Check className="w-4 h-4 text-green-600 shrink-0" />
                  Free cancellation up to 24 hrs before pickup
                </div>

                <div className="flex gap-3">
                  <a href="tel:+918001234567" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors">
                    <Phone className="w-4 h-4" /> Call
                  </a>
                  <a href="#" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors">
                    <MessageSquare className="w-4 h-4" /> Chat
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
