import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Star, ShieldCheck, Clock, CreditCard, Users, Search, Heart } from "lucide-react";

const CATEGORIES = [
  { name: "Luxury", count: 45, price: 9999, img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=500&h=340&fit=crop&q=80" },
  { name: "Sports", count: 24, price: 14999, img: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=500&h=340&fit=crop&q=80" },
  { name: "SUV", count: 86, price: 4999, img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&h=340&fit=crop&q=80" },
  { name: "Sedan", count: 120, price: 2999, img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=500&h=340&fit=crop&q=80" },
  { name: "Electric", count: 15, price: 5999, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500&h=340&fit=crop&q=80" },
];

const COLLECTIONS = [
  { name: "Luxury Collection", desc: "Experience ultimate comfort", img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=700&h=500&fit=crop&q=80" },
  { name: "Adventure Collection", desc: "Built for every terrain", img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700&h=500&fit=crop&q=80" },
  { name: "Family Collection", desc: "Perfect for the whole family", img: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=700&h=500&fit=crop&q=80" },
  { name: "Budget Collection", desc: "Best value for money", img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=700&h=500&fit=crop&q=80" },
];

const TRENDING = [
  { id: 1, name: "Porsche 911 Carrera S", brand: "Porsche", price: 19999, img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=600&h=400&fit=crop&q=80", rating: 4.9, reviews: 120 },
  { id: 2, name: "Range Rover Evoque", brand: "Land Rover", price: 7499, img: "https://images.unsplash.com/photo-1562141989-c5c79ac8f576?w=600&h=400&fit=crop&q=80", rating: 4.8, reviews: 98 },
  { id: 3, name: "BMW X5", brand: "BMW", price: 6499, img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=600&h=400&fit=crop&q=80", rating: 4.7, reviews: 85 },
  { id: 4, name: "Mercedes C-Class", brand: "Mercedes", price: 5499, img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop&q=80", rating: 4.8, reviews: 112 },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-secondary">
        <img
          src="https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=2000&h=1200&fit=crop&q=80"
          alt="Luxury Car"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

        <div className="container mx-auto px-6 md:px-12 relative z-10 pt-16">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-4 block">Premium Self Drive</span>
            <h1 className="text-white font-serif text-5xl md:text-7xl font-bold leading-tight mb-6">
              Drive the <br />
              <em className="text-primary not-italic">Extraordinary</em>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed max-w-lg">
              Discover unmatched comfort and luxury. Premium self-drive car rental service across major cities in India.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-accent h-14 px-8 text-base rounded-full">
                <Link href="/cars">Book Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white h-14 px-8 text-base rounded-full backdrop-blur-sm bg-transparent">
                <Link href="/cars"><Search className="w-5 h-5 mr-2" /> Explore Fleet</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-border py-8 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-border">
            <div className="text-center px-4">
              <h3 className="font-mono text-3xl font-bold text-foreground mb-1">25K+</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Satisfied Customers</p>
            </div>
            <div className="text-center px-4">
              <h3 className="font-mono text-3xl font-bold text-foreground mb-1">500+</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Cars Available</p>
            </div>
            <div className="text-center px-4">
              <h3 className="font-mono text-3xl font-bold text-foreground mb-1">50+</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Locations</p>
            </div>
            <div className="text-center px-4">
              <div className="flex items-center justify-center gap-1 mb-1">
                <h3 className="font-mono text-3xl font-bold text-foreground">4.9</h3>
                <Star className="w-6 h-6 fill-primary text-primary" />
              </div>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Our Fleet</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Browse by Category</h2>
            </div>
            <Link href="/categories" className="hidden md:flex items-center text-primary font-medium hover:text-accent transition-colors group text-sm">
              View All <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="flex overflow-x-auto pb-4 -mx-4 px-4 gap-6 snap-x snap-mandatory">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={i}
                href={`/cars?category=${cat.name.toLowerCase()}`}
                className="min-w-[280px] sm:min-w-[300px] bg-white rounded-2xl overflow-hidden border border-border shadow-sm group hover:shadow-lg hover:border-primary transition-all snap-start block"
              >
                <div className="h-[180px] overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-serif font-bold text-lg text-foreground">{cat.name}</h3>
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold">{cat.count} Cars</span>
                  </div>
                  <p className="text-muted-foreground text-sm">From <span className="font-mono font-bold text-primary">₹{cat.price.toLocaleString()}</span> /day</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Curated For You</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Featured Collections</h2>
            </div>
            <Link href="/cars" className="hidden md:flex items-center text-primary font-medium hover:text-accent transition-colors group text-sm">
              View All <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {COLLECTIONS.map((col, i) => (
              <Link key={i} href={`/cars?collection=${col.name.toLowerCase().replace(" ", "-")}`} className="group relative h-[300px] rounded-2xl overflow-hidden shadow-md block">
                <img
                  src={col.img}
                  alt={col.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="font-serif text-xl font-bold text-white mb-1">{col.name}</h3>
                  <p className="text-white/60 text-xs mb-2">{col.desc}</p>
                  <span className="inline-flex items-center text-primary font-medium hover:text-accent text-sm">
                    Explore <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Cars */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Most Loved</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Trending Cars</h2>
            </div>
            <Link href="/cars" className="hidden md:flex items-center text-primary font-medium hover:text-accent transition-colors group text-sm">
              View All <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRENDING.map((car) => (
              <div key={car.id} className="bg-white rounded-xl overflow-hidden border border-border shadow-sm group hover:shadow-lg hover:border-primary/30 transition-all relative flex flex-col">
                <span className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">Popular</span>
                <button className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white text-muted-foreground hover:text-destructive transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
                <div className="h-48 overflow-hidden bg-muted">
                  <img
                    src={car.img}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">{car.brand}</p>
                  <h3 className="font-serif font-bold text-lg text-foreground leading-tight mb-2">{car.name}</h3>
                  <div className="flex items-center gap-1 mb-4">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="text-sm font-medium">{car.rating}</span>
                    <span className="text-xs text-muted-foreground">({car.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <p className="font-mono text-xl font-bold text-primary">₹{car.price.toLocaleString()} <span className="text-sm font-sans text-muted-foreground font-normal">/day</span></p>
                    <Link href={`/cars/${car.id}`} className="bg-secondary hover:bg-secondary/80 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-10 h-12 rounded-full">
              <Link href="/cars">View All Cars</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: CreditCard, title: "No Hidden Charges", desc: "Transparent pricing always." },
              { icon: ShieldCheck, title: "24/7 Customer Support", desc: "We're here anytime." },
              { icon: Clock, title: "Flexible Cancellation", desc: "Cancel up to 24h before." },
              { icon: Users, title: "Trusted by 25K+ Users", desc: "Join our community." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground">{item.title}</h4>
                    <p className="text-muted-foreground text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
