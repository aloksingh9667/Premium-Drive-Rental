import { Link } from "wouter";
import { ArrowRight, MapPin, Calendar, Car, Users, Shield, Clock, Headphones, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOCATIONS = [
  { city: "Goa", cars: 110, price: 2499, img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop&q=80" },
  { city: "Manali", cars: 80, price: 2499, img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&q=80" },
  { city: "Mumbai", cars: 150, price: 1999, img: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=400&h=300&fit=crop&q=80" },
  { city: "Bangalore", cars: 130, price: 1999, img: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop&q=80" },
  { city: "Jaipur", cars: 90, price: 1899, img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=300&fit=crop&q=80" },
  { city: "Delhi", cars: 200, price: 1499, img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&q=80" },
];

const ROUTES = [
  { from: "Manali", to: "Leh", km: 472, days: 2 },
  { from: "Mumbai", to: "Lonavala", km: 96, days: 1 },
  { from: "Bangalore", to: "Coorg", km: 268, days: 2 },
  { from: "Delhi", to: "Shimla", km: 360, days: 2 },
];

const WHY_ITEMS = [
  { icon: Car, title: "Wide Availability", desc: "500+ Premium Cars at every location" },
  { icon: Shield, title: "Best Prices", desc: "Competitive pricing with best value" },
  { icon: Clock, title: "Easy Pickup", desc: "Hassle-free pickup and drop-off" },
  { icon: Headphones, title: "24/7 Support", desc: "We're here to help you anytime" },
  { icon: Shield, title: "Safe & Secure", desc: "Your safety is our first priority" },
];

export default function LocationsPage() {
  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero */}
      <div className="relative h-56 md:h-72 overflow-hidden bg-secondary flex items-center">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&h=600&fit=crop&q=80"
          alt="Locations"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 md:px-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Explore Top Locations</h1>
          <p className="text-white/70 text-base md:text-lg mb-8 max-w-md">
            Find the perfect car and drive to the most beautiful places across India.
          </p>
          {/* Quick Booking Bar */}
          <div className="flex flex-wrap items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 w-fit">
            <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2.5 text-white text-sm min-w-[160px]">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Select Location</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2.5 text-white text-sm min-w-[130px]">
              <Calendar className="w-4 h-4 text-primary" />
              <span>Pick-up Date</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2.5 text-white text-sm min-w-[130px]">
              <Calendar className="w-4 h-4 text-primary" />
              <span>Return Date</span>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-accent rounded-xl px-6 h-10">
              Explore Cars <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Popular Locations */}
      <section className="container mx-auto px-4 mt-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Where to Go</span>
            <h2 className="font-serif text-3xl font-bold text-foreground">Popular Locations</h2>
          </div>
          <Link href="/cars" className="hidden md:flex items-center text-primary font-medium hover:text-accent transition-colors group text-sm">
            View All Locations <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {LOCATIONS.map((loc) => (
            <Link key={loc.city} href={`/cars?location=${loc.city.toLowerCase()}`} className="group block">
              <div className="relative rounded-2xl overflow-hidden h-48 border border-border shadow-sm hover:shadow-lg transition-all">
                <img
                  src={loc.img}
                  alt={loc.city}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-serif font-bold text-white text-lg leading-tight">{loc.city}</h3>
                  <p className="text-white/70 text-xs mt-0.5">{loc.cars}+ Cars</p>
                  <p className="text-primary text-xs font-bold mt-1">From ₹{loc.price.toLocaleString()}/day</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Road Trip Routes */}
      <section className="container mx-auto px-4 mt-20">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Plan Your Drive</span>
            <h2 className="font-serif text-3xl font-bold text-foreground">Top Road Trip Routes</h2>
            <p className="text-muted-foreground mt-1 text-sm">Discover the best routes and enjoy your journey</p>
          </div>
          <Link href="/cars" className="hidden md:flex items-center text-primary font-medium hover:text-accent text-sm group">
            View All Routes <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ROUTES.map((route, i) => {
            const imgs = [
              "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=250&fit=crop&q=80",
              "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=500&h=250&fit=crop&q=80",
              "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=500&h=250&fit=crop&q=80",
              "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=500&h=250&fit=crop&q=80",
            ];
            return (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-40 overflow-hidden relative">
                  <img src={imgs[i]} alt={`${route.from} to ${route.to}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-serif font-bold text-foreground">{route.from}</span>
                    <ChevronRight className="w-4 h-4 text-primary" />
                    <span className="font-serif font-bold text-foreground">{route.to}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span>{route.km} km</span>
                    <span>•</span>
                    <span>{route.days} {route.days > 1 ? "Days" : "Day"}</span>
                  </div>
                  <Link href="/cars" className="inline-flex items-center text-primary text-sm font-medium hover:text-accent transition-colors group/link">
                    Explore Route <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Our Locations */}
      <section className="container mx-auto px-4 mt-20">
        <div className="mb-10">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Why Choose Us</span>
          <h2 className="font-serif text-3xl font-bold text-foreground">Why Choose Our Locations</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {WHY_ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="text-center p-6 bg-white rounded-2xl border border-border shadow-sm hover:border-primary transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-sm text-foreground mb-1">{item.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4 mt-20">
        <div className="bg-secondary rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white mb-1">Subscribe to our newsletter</h3>
            <p className="text-muted-foreground text-sm">Get exclusive offers &amp; travel inspiration straight to your inbox.</p>
          </div>
          <div className="flex w-full md:w-auto">
            <input type="email" placeholder="Enter your email address" className="bg-white/10 text-white placeholder:text-white/50 px-4 py-3 rounded-l-xl outline-none text-sm flex-1 md:w-72 border border-white/10" />
            <Button className="bg-primary text-primary-foreground hover:bg-accent rounded-l-none rounded-r-xl px-6">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
