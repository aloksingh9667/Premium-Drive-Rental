import { useState } from "react";
import { Link } from "wouter";
import {
  Star, Heart, ChevronRight, ChevronLeft, Play, MapPin,
  Calendar, ArrowRight, Shield, Users, Phone, Clock,
  BadgeCheck, Smile, Car, CreditCard, Facebook, Instagram,
  Twitter, Youtube, Mail, Search
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { name: "Hatchback", price: 999,  img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=400&h=260&fit=crop&q=80" },
  { name: "Sedan",     price: 1499, img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400&h=260&fit=crop&q=80" },
  { name: "SUV",       price: 2999, img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=260&fit=crop&q=80" },
  { name: "Luxury",    price: 9999, img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=400&h=260&fit=crop&q=80" },
  { name: "Convertible",price:6999, img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=260&fit=crop&q=80" },
  { name: "MUV",       price: 3499, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=260&fit=crop&q=80" },
];

const POPULAR_CARS = [
  { id: 1,  name: "Toyota Fortuner",   brand: "Toyota",   type: "SUV",   fuel: "Diesel",  trans: "Automatic", price: 2499, rating: 4.8, reviews: 102, badge: "Popular",    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=260&fit=crop&q=80" },
  { id: 2,  name: "Mercedes C-Class",  brand: "Mercedes", type: "Sedan", fuel: "Petrol",  trans: "Automatic", price: 3499, rating: 4.9, reviews: 98,  badge: "Best Seller", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=260&fit=crop&q=80" },
  { id: 3,  name: "BMW X5",            brand: "BMW",      type: "SUV",   fuel: "Petrol",  trans: "Automatic", price: 4999, rating: 4.9, reviews: 76,  badge: "New Arrival", img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=400&h=260&fit=crop&q=80" },
  { id: 4,  name: "Audi A6",           brand: "Audi",     type: "Sedan", fuel: "Petrol",  trans: "Automatic", price: 3799, rating: 4.7, reviews: 84,  badge: "",            img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=260&fit=crop&q=80" },
  { id: 5,  name: "Hyundai Creta",     brand: "Hyundai",  type: "SUV",   fuel: "Petrol",  trans: "Automatic", price: 1999, rating: 4.6, reviews: 200, badge: "Popular",    img: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=400&h=260&fit=crop&q=80" },
  { id: 6,  name: "Porsche 911",       brand: "Porsche",  type: "Sports",fuel: "Petrol",  trans: "Automatic", price: 19999,rating: 4.9, reviews: 120, badge: "Premium",   img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=400&h=260&fit=crop&q=80" },
];

const REVIEWS = [
  { name: "Rohit Sharma",  city: "Mumbai",    stars: 5, text: "Amazing experience! The car was in perfect condition and the booking process was so smooth." },
  { name: "Neha Patel",    city: "Ahmedabad", stars: 5, text: "Luxora provides the best cars at the best prices. Highly recommended for road trips!" },
  { name: "Vikram Singh",  city: "Pune",      stars: 5, text: "Excellent service and 24/7 support. Will definitely book again!" },
  { name: "Ananya Desai",  city: "Bangalore", stars: 5, text: "The luxury cars are just awesome. Felt like a VIP throughout my journey." },
];

const RECENT = [
  { id: 5,  name: "Hyundai Creta", type: "SUV",   fuel: "Diesel", trans: "Automatic", price: 1999, img: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=300&h=200&fit=crop&q=80" },
  { id: 7,  name: "Honda City",    type: "Sedan", fuel: "Petrol", trans: "Automatic", price: 1699, img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=300&h=200&fit=crop&q=80" },
  { id: 8,  name: "BMW 3 Series",  type: "Sedan", fuel: "Petrol", trans: "Automatic", price: 3999, img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=300&h=200&fit=crop&q=80" },
  { id: 9,  name: "Maruti Swift",  type: "Hatchback",fuel:"Petrol",trans:"Manual",    price: 999,  img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=300&h=200&fit=crop&q=80" },
];

const BADGE_COLOR: Record<string, string> = {
  "Popular":    "bg-primary text-primary-foreground",
  "Best Seller":"bg-green-600 text-white",
  "New Arrival":"bg-blue-600 text-white",
  "Premium":    "bg-purple-600 text-white",
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function Home() {
  const [carStart, setCarStart] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [pickDate, setPickDate] = useState("");
  const [dropDate, setDropDate] = useState("");

  const carsVisible = 4;
  const maxStart = POPULAR_CARS.length - carsVisible;

  const toggleWishlist = (id: number) =>
    setWishlist(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  return (
    <div className="flex flex-col min-h-screen bg-background">

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#0f0f10]">
        {/* Hero content area */}
        <div className="relative overflow-hidden">
          {/* Right-side car image — desktop only */}
          <div className="absolute right-0 top-0 bottom-0 w-[55%] hidden md:block pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&h=800&fit=crop&q=90"
              alt="Luxury Car"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f10] via-[#0f0f10]/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f10]/70 via-transparent to-transparent" />
          </div>

          {/* Mobile background image */}
          <div className="md:hidden absolute inset-0 pointer-events-none">
            <img src="https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&h=600&fit=crop&q=80" alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-[#0f0f10]/80" />
          </div>

          {/* Hero text */}
          <div className="container mx-auto px-4 relative z-10 py-16 md:py-24 flex flex-col justify-center min-h-[60vh]">
            <div className="max-w-xl">
              <h1 className="font-serif text-[42px] sm:text-5xl md:text-6xl font-bold leading-[1.1] text-white mb-1">
                Drive Luxury.
              </h1>
              <h1 className="font-serif text-[42px] sm:text-5xl md:text-6xl font-bold leading-[1.1] text-primary italic mb-5">
                Live the Experience.
              </h1>
              <p className="text-white/65 text-sm md:text-base leading-relaxed mb-8 max-w-md">
                Premium cars. Best prices. Unmatched service.<br className="hidden sm:block" />
                Your journey, our priority.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Car,    label: "1000+", sub: "Premium Cars" },
                  { icon: MapPin, label: "50+",   sub: "Cities" },
                  { icon: Clock,  label: "24/7",  sub: "Customer Support" },
                ].map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2">
                      <Icon className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="font-mono font-bold text-white text-sm">{b.label}</span>
                      <span className="text-white/55 text-xs">{b.sub}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── Search Bar — sits inside hero dark section ── */}
        <div className="container mx-auto px-4 pb-8">
          <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
              <div>
                <label className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  <MapPin className="w-3 h-3 text-primary" /> Pick-up Location
                </label>
                <input value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Select location"
                  className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:border-primary outline-none bg-white" />
              </div>
              <div>
                <label className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  <MapPin className="w-3 h-3 text-primary" /> Drop Location
                </label>
                <input value={drop} onChange={e => setDrop(e.target.value)} placeholder="Select location"
                  className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:border-primary outline-none bg-white" />
              </div>
              <div>
                <label className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  <Calendar className="w-3 h-3 text-primary" /> Pick-up Date
                </label>
                <input type="date" value={pickDate} onChange={e => setPickDate(e.target.value)}
                  className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:border-primary outline-none bg-white" />
              </div>
              <div>
                <label className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  <Calendar className="w-3 h-3 text-primary" /> Drop-off Date
                </label>
                <input type="date" value={dropDate} onChange={e => setDropDate(e.target.value)}
                  className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:border-primary outline-none bg-white" />
              </div>
              <div className="flex items-end sm:col-span-2 xl:col-span-1">
                <Link href="/cars" className="w-full bg-primary hover:bg-accent text-primary-foreground font-bold rounded-xl px-6 py-3 text-sm transition-colors flex items-center justify-center gap-2 shadow-lg">
                  <Search className="w-4 h-4" /> Search Cars
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. BROWSE BY CATEGORY ────────────────────────────────────────────── */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">Browse by Category</h2>
            <Link href="/categories" className="flex items-center gap-1 text-primary text-sm font-semibold hover:text-accent transition-colors">
              View All Categories <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={i}
                href={`/cars?category=${cat.name.toLowerCase()}`}
                className="group bg-white rounded-2xl overflow-hidden border border-border hover:border-primary hover:shadow-lg transition-all text-center block"
              >
                <div className="h-28 overflow-hidden">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="p-3">
                  <p className="font-serif font-bold text-sm text-foreground mb-0.5">{cat.name}</p>
                  <p className="text-xs text-muted-foreground">From ₹{cat.price.toLocaleString()}/day</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. POPULAR CARS ──────────────────────────────────────────────────── */}
      <section className="py-14 bg-[#f8f8f5]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">Popular Cars</h2>
            <Link href="/cars" className="flex items-center gap-1 text-primary text-sm font-semibold hover:text-accent transition-colors">
              View All Cars <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            {/* prev arrow */}
            <button
              onClick={() => setCarStart(s => Math.max(0, s - 1))}
              disabled={carStart === 0}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 overflow-hidden">
              {POPULAR_CARS.slice(carStart, carStart + carsVisible).map(car => (
                <div key={car.id} className="group bg-white rounded-2xl overflow-hidden border border-border hover:border-primary hover:shadow-xl transition-all relative">
                  {/* Badge */}
                  {car.badge && (
                    <span className={`absolute top-3 left-3 z-10 text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${BADGE_COLOR[car.badge]}`}>
                      {car.badge}
                    </span>
                  )}
                  {/* Wishlist */}
                  <button
                    onClick={() => toggleWishlist(car.id)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-red-50 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${wishlist.includes(car.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                  </button>
                  <div className="h-44 overflow-hidden bg-muted">
                    <img src={car.img} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-4">
                    <div className="flex flex-wrap gap-1 mb-2">
                      <span className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{car.type}</span>
                      <span className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{car.fuel}</span>
                      <span className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{car.trans}</span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-foreground mb-1">{car.name}</h3>
                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                      <span className="text-sm font-bold text-foreground">{car.rating}</span>
                      <span className="text-xs text-muted-foreground">({car.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-xl font-black text-primary">₹{car.price.toLocaleString()}</span>
                        <span className="text-xs text-muted-foreground">/day</span>
                      </div>
                      <Link href={`/cars/${car.id}`} className="bg-primary hover:bg-accent text-primary-foreground text-xs font-bold px-4 py-2 rounded-xl transition-colors">
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* next arrow */}
            <button
              onClick={() => setCarStart(s => Math.min(maxStart, s + 1))}
              disabled={carStart >= maxStart}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ── 4. WHY CHOOSE LUXORA ─────────────────────────────────────────────── */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-10 text-center">Why Choose Luxora?</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {[
              { icon: BadgeCheck, title: "Best Price Guarantee",   desc: "We always offer the best prices with no hidden charges." },
              { icon: Car,        title: "Wide Range of Cars",      desc: "From economy to luxury, we have the perfect car for every need." },
              { icon: Smile,      title: "Easy Booking",            desc: "Book in just a few clicks and get on the road instantly." },
              { icon: Users,      title: "24/7 Support",            desc: "Our team is always here to help you anytime, anywhere." },
              { icon: Shield,     title: "Flexible Cancellation",   desc: "Cancel or modify your bookings with ease and flexibility." },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-white rounded-2xl border border-border p-5 text-center hover:border-primary hover:shadow-md transition-all group">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                    <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-serif font-bold text-sm text-foreground mb-2">{f.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. VIDEO / EXPERIENCE SECTION ────────────────────────────────────── */}
      <section className="py-14 bg-[#f8f8f5]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left: Video Thumbnail */}
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-muted group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop&q=80"
                alt="Experience video"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform mb-4">
                  <Play className="w-7 h-7 text-primary-foreground fill-primary-foreground ml-1" />
                </div>
                <p className="text-white font-serif text-lg font-bold">Experience the Joy of Driving</p>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white/80 text-xs">
                <Play className="w-3 h-3" /> 0:40 / 1:15
              </div>
            </div>

            {/* Right: Text */}
            <div>
              <p className="text-primary font-bold text-xs tracking-widest uppercase mb-2">#LuxoraExperience</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
                More Than a Ride,<br />It's an <span className="text-primary italic">Experience</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
                From stunning landscapes to city lights, every journey becomes unforgettable with Luxora. We curate drives that inspire, not just rides that transport.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-primary-foreground font-bold px-6 py-3 rounded-xl transition-colors text-sm mb-10">
                <Play className="w-4 h-4 fill-primary-foreground" /> Watch Full Video
              </Link>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { value: "10K+",  label: "Happy Customers" },
                  { value: "50+",   label: "Top Cities" },
                  { value: "1000+", label: "Premium Cars" },
                  { value: "4.8★",  label: "Average Rating" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <p className="font-mono text-2xl font-black text-primary mb-0.5">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CUSTOMER REVIEWS ─────────────────────────────────────────────── */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">What Our Customers Say</h2>
            <Link href="/reviews" className="flex items-center gap-1 text-primary text-sm font-semibold hover:text-accent transition-colors">
              View All Reviews <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative">
            <button
              onClick={() => setReviewIdx(i => Math.max(0, i - 1))}
              disabled={reviewIdx === 0}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {REVIEWS.map((r, i) => (
                <div key={i} className="bg-white rounded-2xl border border-border p-5 hover:shadow-md hover:border-primary/30 transition-all">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: r.stars }).map((_, j) => <Star key={j} className="w-4 h-4 fill-primary text-primary" />)}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">"{r.text}"</p>
                  <div className="flex items-center gap-3 pt-3 border-t border-border">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-primary font-bold text-xs">{r.name.split(" ").map(w => w[0]).join("")}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.city}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setReviewIdx(i => i + 1)}
              disabled={reviewIdx >= REVIEWS.length - 4}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all disabled:opacity-30"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ── 7. RECENTLY VIEWED ──────────────────────────────────────────────── */}
      <section className="py-14 bg-[#f8f8f5]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">Recently Viewed</h2>
            <Link href="/cars" className="flex items-center gap-1 text-primary text-sm font-semibold hover:text-accent transition-colors">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {RECENT.map(car => (
              <Link key={car.id} href={`/cars/${car.id}`} className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all block relative">
                <button
                  onClick={e => { e.preventDefault(); toggleWishlist(car.id); }}
                  className="absolute top-2.5 right-2.5 z-10 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm"
                >
                  <Heart className={`w-3.5 h-3.5 ${wishlist.includes(car.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                </button>
                <div className="h-32 overflow-hidden bg-muted">
                  <img src={car.img} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="p-3">
                  <h3 className="font-serif font-bold text-sm text-foreground mb-1">{car.name}</h3>
                  <p className="text-[11px] text-muted-foreground mb-2">{car.type} · {car.fuel} · {car.trans}</p>
                  <p className="font-mono font-bold text-primary text-base">₹{car.price.toLocaleString()}<span className="text-[10px] font-sans text-muted-foreground font-normal">/day</span></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. DOWNLOAD APP ─────────────────────────────────────────────────── */}
      <section className="bg-secondary py-14">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-6">
              {/* phone mockup placeholder */}
              <div className="w-24 h-24 bg-primary/20 rounded-3xl flex items-center justify-center shrink-0">
                <Phone className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">Download the Luxora App</h2>
                <p className="text-white/60 text-sm">Book your dream car on the go. Fast, easy &amp; convenient.</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-xl transition-colors">
                <div className="text-2xl leading-none">▶</div>
                <div>
                  <p className="text-[10px] text-white/60">GET IT ON</p>
                  <p className="font-bold text-sm">Google Play</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-xl transition-colors">
                <div className="text-2xl leading-none"></div>
                <div>
                  <p className="text-[10px] text-white/60">DOWNLOAD ON THE</p>
                  <p className="font-bold text-sm">App Store</p>
                </div>
              </a>
              <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center shrink-0">
                <div className="grid grid-cols-4 gap-0.5">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className={`w-4 h-4 rounded-sm ${[0,1,4,5,2,3,6,7,8,10,13,15].includes(i) ? "bg-secondary" : "bg-white"}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. NEWSLETTER ────────────────────────────────────────────────────── */}
      <section className="py-10 bg-[#f8f8f5] border-y border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-foreground">Subscribe to Our Newsletter</h3>
                <p className="text-muted-foreground text-sm">Get the latest offers, news &amp; updates delivered to your inbox.</p>
              </div>
            </div>
            <div className="flex w-full md:w-auto md:min-w-[420px]">
              {subscribed ? (
                <div className="flex-1 flex items-center gap-2 text-green-600 font-semibold text-sm px-4 py-3 bg-green-50 rounded-xl border border-green-200">
                  ✓ You're subscribed! Thank you.
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && email && setSubscribed(true)}
                    className="flex-1 border border-border rounded-l-xl px-4 py-3 text-sm focus:border-primary outline-none bg-white"
                  />
                  <button
                    onClick={() => email && setSubscribed(true)}
                    className="bg-primary hover:bg-accent text-primary-foreground font-bold px-6 py-3 rounded-r-xl text-sm transition-colors whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="bg-secondary text-white">
        <div className="container mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary/20 p-1.5 rounded-lg"><Shield className="w-5 h-5 text-primary fill-primary" /></div>
              <div>
                <p className="font-serif font-bold text-lg text-white leading-none">LUXORA</p>
                <p className="text-[9px] tracking-[0.2em] text-primary font-bold">DRIVE LUXURY</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-xs">
              Luxora Car Rentals is your trusted partner for premium car rentals across India. Drive luxury, experience comfort.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-serif font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              {["About Us", "Careers", "Press & Media", "Blog", "Contact Us"].map(l => (
                <li key={l}><a href="#" className="hover:text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              {[["All Cars","/cars"],["Offers","/offers"],["Locations","/locations"],["Track Booking","#"],["Help Center","#"]].map(([l,h]) => (
                <li key={l}><a href={h} className="hover:text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Support + Contact */}
          <div>
            <h4 className="font-serif font-bold text-white mb-4">Support</h4>
            <ul className="space-y-2.5 text-sm text-white/50 mb-6">
              {["FAQs","Terms & Conditions","Privacy Policy","Cancellation Policy","Sitemap"].map(l => (
                <li key={l}><a href="#" className="hover:text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
            <h4 className="font-serif font-bold text-white mb-3">Contact Us</h4>
            <div className="space-y-2 text-sm text-white/50">
              <p className="flex items-start gap-2"><MapPin className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" /> 123 Luxury Street, Mumbai 400001</p>
              <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-primary shrink-0" /> +91 98765-43210</p>
              <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-primary shrink-0" /> support@luxoracars.com</p>
              <p className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-primary shrink-0" /> Mon – Sun: 24/7</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40">
            <p>© {new Date().getFullYear()} Luxora Car Rentals. All Rights Reserved.</p>
            <div className="flex items-center gap-2">
              <span>We Accept:</span>
              {["VISA","Mastercard","RuPay","UPI"].map(p => (
                <span key={p} className="bg-white/10 text-white/70 text-[10px] font-bold px-2 py-0.5 rounded">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
